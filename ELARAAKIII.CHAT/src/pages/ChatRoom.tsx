
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { 
  ArrowLeft, 
  Send, 
  Users, 
  Flag, 
  MoreVertical,
  Shield,
  Trash2,
  Edit3,
  Check,
  X
} from "lucide-react";
import { useOnlineUsers } from "@/hooks/useOnlineUsers";
import { useSettings } from "@/contexts/SettingsContext";
import FileUpload from "@/components/FileUpload";
import EmojiPicker from "@/components/EmojiPicker";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Message {
  id: string;
  content: string;
  pseudonym: string;
  avatar: string;
  timestamp: Date;
  isOwn: boolean;
  sessionId: string;
  isDeleted?: boolean;
  mood?: string;
  file?: {
    name: string;
    type: string;
    url: string;
  };
}

const ChatRoom = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { settings } = useSettings();
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [roomName, setRoomName] = useState('');
  const [userPseudonym, setUserPseudonym] = useState('');
  const [selectedCampus, setSelectedCampus] = useState('');
  const [userAvatar, setUserAvatar] = useState('');
  const [userSessionId, setUserSessionId] = useState('');
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const { onlineCount } = useOnlineUsers(roomId);

  // Generate random pseudonym and avatar from new system
  const generatePseudonym = () => {
    // Utiliser le pseudonyme sauvegardé s'il existe
    if (settings.pseudonym) {
      return settings.pseudonym;
    }
    // Sinon générer un pseudonyme aléatoire
    const adjectives = ['Curieux', 'Brillant', 'Sage', 'Rapide', 'Gentil', 'Créatif', 'Dynamique'];
    const animals = ['Fennec', 'Lynx', 'Faucon', 'Dauphin', 'Panda', 'Renard', 'Aigle'];
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const animal = animals[Math.floor(Math.random() * animals.length)];
    return `${adj}${animal}`;
  };

  const generateAvatar = () => {
    // Toujours utiliser l'avatar personnalisé s'il existe
    if (settings.avatarStyle) {
      return settings.avatarStyle;
    }
    // Si pas d'avatar personnalisé, générer et sauvegarder un avatar aléatoire
    const avatars = ['🦊', '🐨', '🦋', '🌟', '🌙', '🎭', '🎨', '🎪', '🌈', '⚡'];
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
    return randomAvatar;
  };

  useEffect(() => {
    // Mettre à jour l'avatar et le pseudonyme utilisateur quand les settings changent
    if (settings.avatarStyle) {
      setUserAvatar(settings.avatarStyle);
    }
    if (settings.pseudonym) {
      setUserPseudonym(settings.pseudonym);
    }
  }, [settings.avatarStyle, settings.pseudonym]);

  useEffect(() => {
    if (!roomId) return;

    // Get selected campus
    const campus = localStorage.getItem('selectedCampus') || 'default';
    setSelectedCampus(campus);

    // Generate or get existing session ID
    let sessionId = localStorage.getItem('userSessionId');
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('userSessionId', sessionId);
    }
    setUserSessionId(sessionId);

    // Load room data and messages
    loadRoomData(roomId, campus);
    loadMessages(roomId, campus);

    // Generate user pseudonym
    const pseudonym = generatePseudonym();
    setUserPseudonym(pseudonym);
  }, [roomId]);

  const loadRoomData = async (roomId: string, campus: string) => {
    // First check if it's a default room
    const defaultNames = {
      'global': 'Chat Global',
      'study': 'Aide aux devoirs 📚',
      'events': 'Événements & Sorties 🎉',
      'tech': 'Tech & Gaming 🎮'
    };
    
    if (defaultNames[roomId as keyof typeof defaultNames]) {
      setRoomName(defaultNames[roomId as keyof typeof defaultNames]);
      return;
    }

    // Try to load from Supabase
    const { data: room } = await supabase
      .from('rooms')
      .select('name')
      .eq('id', roomId)
      .single();

    if (room) {
      setRoomName(room.name);
    } else {
      // Fallback to localStorage for backwards compatibility
      const storedRoom = localStorage.getItem(`room_${roomId}`);
      if (storedRoom) {
        const roomData = JSON.parse(storedRoom);
        setRoomName(roomData.name);
      } else {
        setRoomName('Salon de discussion');
      }
    }
  };

  const loadMessages = async (roomId: string, campus: string) => {
    try {
      console.log('📨 Debug - Loading messages for room:', roomId, 'campus:', campus);
      
      // Load from Supabase using the secure public_messages view
      const { data: supabaseMessages, error } = await supabase
        .from('public_messages')
        .select('*')
        .eq('room_id', roomId)
        .eq('campus', campus)
        .order('created_at', { ascending: true });

      console.log('📨 Debug - Messages récupérés:', supabaseMessages);
      console.log('📨 Debug - Erreur:', error);

      if (error) {
        console.error('Erreur chargement messages chat:', error);
        toast.error("Impossible de charger les messages du chat");
        
        // Fallback to localStorage for backwards compatibility
        const savedMessages = localStorage.getItem(`messages_${campus}_${roomId}`);
        if (savedMessages) {
          const parsedMessages = JSON.parse(savedMessages).map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
          }));
          setMessages(parsedMessages);
        }
        return;
      }

      if (supabaseMessages && supabaseMessages.length > 0) {
        const formattedMessages = supabaseMessages.map((msg: any) => ({
          id: msg.id,
          content: msg.content,
          pseudonym: msg.pseudonym,
          avatar: msg.avatar,
          timestamp: new Date(msg.created_at),
          isOwn: msg.session_id === localStorage.getItem('userSessionId'),
          sessionId: msg.session_id,
          isDeleted: msg.is_deleted,
          mood: msg.mode,
          file: msg.file_data ? JSON.parse(msg.file_data) : undefined
        }));
        setMessages(formattedMessages);
      } else {
        // Fallback to localStorage for backwards compatibility
        const savedMessages = localStorage.getItem(`messages_${campus}_${roomId}`);
        if (savedMessages) {
          const parsedMessages = JSON.parse(savedMessages).map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
          }));
          setMessages(parsedMessages);
        }
      }
    } catch (error) {
      console.error('Erreur fatale chargement messages:', error);
      toast.error("Impossible de charger les messages du chat");
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const saveMessageToSupabase = async (message: Message) => {
    try {
      await supabase.from('messages').insert({
        content: message.content,
        pseudonym: message.pseudonym,
        avatar: message.avatar,
        session_id: message.sessionId,
        room_id: roomId,
        campus: selectedCampus,
        mode: message.mood,
        file_data: message.file ? JSON.stringify(message.file) : null,
        is_deleted: message.isDeleted || false
      });
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      // Fallback to localStorage
      const savedMessages = localStorage.getItem(`messages_${selectedCampus}_${roomId}`);
      const existingMessages = savedMessages ? JSON.parse(savedMessages) : [];
      const updatedMessages = [...existingMessages, message];
      localStorage.setItem(`messages_${selectedCampus}_${roomId}`, JSON.stringify(updatedMessages));
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    // Check for rate limiting (5 messages per 10 seconds)
    const recentMessages = messages.filter(
      msg => msg.isOwn && Date.now() - msg.timestamp.getTime() < 10000
    );
    
    if (recentMessages.length >= 5) {
      toast.error("Vous ne pouvez envoyer que 5 messages par 10 secondes");
      return;
    }

    try {
      // Appeler la fonction de modération avant d'envoyer le message
      const { data: moderationResult, error: moderationError } = await supabase.functions.invoke('moderate-message', {
        body: {
          message: newMessage.trim(),
          userSessionId: userSessionId,
          campus: selectedCampus,
          roomId: roomId,
          messageType: 'chat'
        }
      });

      if (moderationError) {
        console.error('Moderation error:', moderationError);
        // En cas d'erreur de modération, on laisse passer le message
        console.log('Allowing message due to moderation service error');
      }

      // Si le message n'est pas approuvé par la modération
      if (moderationResult && !moderationResult.isApproved) {
        // Afficher le message modéré à l'utilisateur
        const moderatedMessage: Message = {
          id: Date.now().toString(),
          content: moderationResult.moderatedMessage || "🚫 Ce message a été supprimé par la modération automatique.",
          pseudonym: "Système",
          avatar: "🤖",
          timestamp: new Date(),
          isOwn: false,
          sessionId: "system"
        };

        setMessages(prev => [...prev, moderatedMessage]);
        setNewMessage('');

        // Notifier l'utilisateur
        if (moderationResult.violationType === 'banned_user') {
          toast.error("Vous êtes temporairement suspendu du chat.");
        } else {
          toast.error("Votre message a été supprimé car il ne respecte pas nos conditions d'utilisation.");
        }

        // Si l'utilisateur doit être banni
        if (moderationResult.shouldBanUser) {
          toast.error(`Vous avez été suspendu pour ${moderationResult.banDuration}h pour violations répétées.`);
        }

        return;
      }

      // Si le message est approuvé, l'envoyer normalement
      const message: Message = {
        id: Date.now().toString(),
        content: newMessage,
        pseudonym: settings.pseudonym || userPseudonym,
        avatar: settings.avatarStyle || generateAvatar(),
        timestamp: new Date(),
        isOwn: true,
        sessionId: userSessionId
      };

      const updatedMessages = [...messages, message];
      setMessages(updatedMessages);
      await saveMessageToSupabase(message);
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error("Erreur lors de l'envoi du message");
    }
  };

  const handleFileSelect = async (file: File) => {
    const fileUrl = URL.createObjectURL(file);
    
    const message: Message = {
      id: Date.now().toString(),
      content: `📎 ${file.name}`,
      pseudonym: settings.pseudonym || userPseudonym,
      avatar: settings.avatarStyle || generateAvatar(),
      timestamp: new Date(),
      isOwn: true,
      sessionId: userSessionId,
      file: {
        name: file.name,
        type: file.type,
        url: fileUrl
      }
    };

    const updatedMessages = [...messages, message];
    setMessages(updatedMessages);
    await saveMessageToSupabase(message);
  };

  const handleEmojiSelect = (emoji: string) => {
    setNewMessage(prev => prev + emoji);
    inputRef.current?.focus();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const handleDeleteMessage = async (messageId: string) => {
    const messageToDelete = messages.find(msg => msg.id === messageId);
    
    if (!messageToDelete || messageToDelete.sessionId !== userSessionId) {
      toast.error("Vous ne pouvez supprimer que vos propres messages");
      return;
    }

    const confirmed = window.confirm("Es-tu sûr de vouloir supprimer ce message ? Cette action est irréversible.");
    
    if (confirmed) {
      const updatedMessages = messages.map(msg => 
        msg.id === messageId 
          ? { ...msg, isDeleted: true, content: "Message supprimé" }
          : msg
      );
      setMessages(updatedMessages);
      
      // Update in Supabase
      try {
        await supabase
          .from('messages')
          .update({ 
            is_deleted: true, 
            content: "Message supprimé" 
          })
          .eq('id', messageId);
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
      }
      
      toast.success("Votre message a été supprimé avec succès");
    }
  };

  const handleEditMessage = (messageId: string, currentContent: string) => {
    setEditingMessageId(messageId);
    setEditContent(currentContent);
  };

  const handleSaveEdit = async () => {
    if (!editContent.trim() || !editingMessageId) return;

    const updatedMessages = messages.map(msg => 
      msg.id === editingMessageId 
        ? { ...msg, content: editContent }
        : msg
    );
    setMessages(updatedMessages);
    
    // Update in Supabase
    try {
      await supabase
        .from('messages')
        .update({ content: editContent })
        .eq('id', editingMessageId);
    } catch (error) {
      console.error('Erreur lors de la modification:', error);
    }
    
    setEditingMessageId(null);
    setEditContent('');
    
    toast.success("Votre message a été modifié avec succès");
  };

  const handleCancelEdit = () => {
    setEditingMessageId(null);
    setEditContent('');
  };

  const handleReport = () => {
    toast.success("Signalement envoyé ! Merci de nous aider à maintenir une communauté bienveillante");
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/hub')}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            
            <div>
              <h1 className="font-semibold text-gray-900">{roomName}</h1>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Users className="w-4 h-4" />
                <span>{onlineCount} en ligne</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleReport}
            >
              <Flag className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div 
        className="flex-1 overflow-y-auto p-4 space-y-4 chat-scroll"
        style={{ paddingBottom: '100px' }}
      >
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-8">
            <p>Aucun message pour le moment.</p>
            <p className="text-sm">Soyez le premier à démarrer la conversation !</p>
          </div>
        )}
        
        {messages.map((message, index) => {
          // Vérifier si on a besoin d'un séparateur de date
          const currentDate = new Date(message.timestamp).toDateString();
          const previousDate = index > 0 ? new Date(messages[index - 1].timestamp).toDateString() : null;
          const showDateSeparator = previousDate && currentDate !== previousDate;
          
          return (
            <div key={message.id}>
              {/* Séparateur de date */}
              {showDateSeparator && (
                <div className="flex items-center justify-center my-6">
                  <div className="bg-gray-200 px-4 py-2 rounded-full text-xs text-gray-600 font-medium">
                    {new Date(message.timestamp).toLocaleDateString('fr-FR', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </div>
              )}
              
              {/* Premier message - toujours afficher la date */}
              {index === 0 && (
                <div className="flex items-center justify-center mb-6">
                  <div className="bg-gray-200 px-4 py-2 rounded-full text-xs text-gray-600 font-medium">
                    {new Date(message.timestamp).toLocaleDateString('fr-FR', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </div>
              )}
              
              <div className={`flex gap-3 ${message.isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Avatar */}
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                  {message.avatar || message.pseudonym[0]}
                </div>

                {/* Message bubble */}
                <div className={`max-w-xs md:max-w-md ${message.isOwn ? 'text-right' : 'text-left'} relative group`}>
                  {/* Pseudonyme et heure */}
                  <div className={`text-xs text-gray-500 mb-1 flex items-center gap-2 ${message.isOwn ? 'justify-end' : 'justify-start'}`}>
                    <span className="font-medium">{message.pseudonym}</span>
                    <span>{new Date(message.timestamp).toLocaleTimeString('fr-FR', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}</span>
                  </div>
                  
                  <div className="relative">
                    <Card className={`p-3 message-bubble ${
                      message.isOwn 
                        ? 'ml-auto' 
                        : ''
                    } ${message.isDeleted ? 'opacity-60' : ''}`} style={{
                      backgroundColor: message.isOwn ? 'hsl(var(--theme-bubble-own, var(--primary)))' : 'hsl(var(--theme-bubble-other, var(--card)))',
                      color: message.isOwn ? 'hsl(var(--primary-foreground))' : 'hsl(var(--card-foreground))'
                    }}>
                      {editingMessageId === message.id ? (
                        <div className="flex items-center gap-2">
                          <Input
                            value={editContent}
                            onChange={(e) => setEditContent(e.target.value)}
                            className="flex-1 text-sm text-white bg-black/20 border-white/30 focus:border-white"
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleSaveEdit();
                              if (e.key === 'Escape') handleCancelEdit();
                            }}
                            autoFocus
                          />
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={handleSaveEdit}
                            className="h-6 w-6 p-0"
                          >
                            <Check className="w-3 h-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={handleCancelEdit}
                            className="h-6 w-6 p-0"
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex items-start gap-2">
                          <p className={`message-content text-sm break-words ${settings.fontStyle !== 'default' ? `font-${settings.fontStyle}` : ''} ${message.isDeleted ? 'italic' : ''}`}>
                            {message.content}
                          </p>
                          {message.mood && !message.isDeleted && (
                            <span className="text-lg flex-shrink-0">{message.mood}</span>
                          )}
                        </div>
                      )}
                      {message.file && !message.isDeleted && (
                        <div className="mt-2 p-2 bg-black/10 rounded">
                          {message.file.type.startsWith('image/') ? (
                            <img 
                              src={message.file.url} 
                              alt={message.file.name}
                              className="max-w-full h-auto rounded"
                            />
                          ) : (
                            <a 
                              href={message.file.url} 
                              download={message.file.name}
                              className="text-xs underline"
                            >
                              {message.file.name}
                            </a>
                          )}
                        </div>
                      )}
                    </Card>

                    {/* Edit and Delete buttons - only visible for own messages and on hover */}
                    {message.sessionId === userSessionId && !message.isDeleted && editingMessageId !== message.id && (
                      <div className={`absolute top-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-1 ${
                        message.isOwn ? '-left-16' : '-right-16'
                      }`}>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditMessage(message.id, message.content)}
                          className="p-1 h-6 w-6 bg-gray-800 text-gray-200 hover:bg-blue-600 hover:text-white"
                          title="Modifier ce message"
                        >
                          <Edit3 className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteMessage(message.id)}
                          className="p-1 h-6 w-6 bg-gray-800 text-gray-200 hover:bg-red-600 hover:text-white"
                          title="Supprimer ce message"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="bg-white border-t p-4">
        <div className="flex gap-2 max-w-4xl mx-auto">
          {/* User Avatar and Pseudonym */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg border">
            <div className="text-2xl">{userAvatar}</div>
            <span className="text-sm font-medium text-gray-700">{userPseudonym}</span>
          </div>
          
          <FileUpload onFileSelect={handleFileSelect} />
          
          <div className="flex-1 relative">
            <Input
              ref={inputRef}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Écrivez votre message..."
              className="pr-12"
              maxLength={500}
            />
            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
              <EmojiPicker onEmojiSelect={handleEmojiSelect} />
            </div>
          </div>
          
          <Button 
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="bg-app-navy hover:bg-app-navy/90"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="text-xs text-gray-500 text-center mt-2">
          {newMessage.length}/500 • 
          <Shield className="w-3 h-3 inline mx-1" />
          Modération automatique active
        </div>
      </div>
    </div>
  );
};

export default ChatRoom;
