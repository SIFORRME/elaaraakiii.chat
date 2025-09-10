
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export const useOnlineUsers = (roomId?: string) => {
  const [onlineCount, setOnlineCount] = useState(0);
  const [userSessions, setUserSessions] = useState<Set<string>>(new Set());

  useEffect(() => {
    const generateSessionId = () => {
      return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    };

    const sessionId = generateSessionId();
    const channelName = roomId ? `presence-room-${roomId}` : 'presence-global';
    
    const channel = supabase.channel(channelName);

    // Écouter les changements de présence
    channel
      .on('presence', { event: 'sync' }, () => {
        const presenceState = channel.presenceState();
        const allUsers = Object.values(presenceState).flat();
        setOnlineCount(allUsers.length);
        setUserSessions(new Set(allUsers.map((user: any) => user.sessionId)));
      })
      .on('presence', { event: 'join' }, ({ newPresences }) => {
        console.log('User joined:', newPresences);
      })
      .on('presence', { event: 'leave' }, ({ leftPresences }) => {
        console.log('User left:', leftPresences);
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          // Tracker la présence de l'utilisateur actuel
          await channel.track({
            sessionId: sessionId,
            online_at: new Date().toISOString(),
          });
        }
      });

    // Nettoyer au démontage
    return () => {
      channel.untrack();
      supabase.removeChannel(channel);
    };
  }, [roomId]);

  return { onlineCount, userSessions };
};
