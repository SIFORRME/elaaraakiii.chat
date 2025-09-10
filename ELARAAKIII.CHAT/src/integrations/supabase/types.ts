export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.12 (cd3cf9e)"
  }
  public: {
    Tables: {
      banned_words: {
        Row: {
          category: string
          created_at: string
          id: string
          language: string
          severity: number | null
          word: string
        }
        Insert: {
          category: string
          created_at?: string
          id?: string
          language: string
          severity?: number | null
          word: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          language?: string
          severity?: number | null
          word?: string
        }
        Relationships: []
      }
      guess_game_attempts: {
        Row: {
          created_at: string
          entry_id: string
          guess: string
          id: string
          is_correct: boolean
          player_session_id: string
        }
        Insert: {
          created_at?: string
          entry_id: string
          guess: string
          id?: string
          is_correct: boolean
          player_session_id: string
        }
        Update: {
          created_at?: string
          entry_id?: string
          guess?: string
          id?: string
          is_correct?: boolean
          player_session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "guess_game_attempts_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "guess_game_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      guess_game_entries: {
        Row: {
          answer: string
          author_session_id: string
          campus: string
          created_at: string
          description: string
          id: string
          solved: boolean | null
          updated_at: string
        }
        Insert: {
          answer: string
          author_session_id: string
          campus: string
          created_at?: string
          description: string
          id?: string
          solved?: boolean | null
          updated_at?: string
        }
        Update: {
          answer?: string
          author_session_id?: string
          campus?: string
          created_at?: string
          description?: string
          id?: string
          solved?: boolean | null
          updated_at?: string
        }
        Relationships: []
      }
      message_likes: {
        Row: {
          created_at: string
          id: string
          message_id: string
          user_session_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          message_id: string
          user_session_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message_id?: string
          user_session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_likes_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "secret_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          avatar: string | null
          campus: string | null
          content: string
          created_at: string | null
          file_data: string | null
          id: string
          is_deleted: boolean | null
          mode: string | null
          pseudonym: string | null
          room_id: string | null
          session_id: string | null
          updated_at: string | null
        }
        Insert: {
          avatar?: string | null
          campus?: string | null
          content: string
          created_at?: string | null
          file_data?: string | null
          id?: string
          is_deleted?: boolean | null
          mode?: string | null
          pseudonym?: string | null
          room_id?: string | null
          session_id?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar?: string | null
          campus?: string | null
          content?: string
          created_at?: string | null
          file_data?: string | null
          id?: string
          is_deleted?: boolean | null
          mode?: string | null
          pseudonym?: string | null
          room_id?: string | null
          session_id?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      moderation_logs: {
        Row: {
          campus: string
          created_at: string
          id: string
          matched_words: string[] | null
          original_message: string
          room_id: string | null
          user_session_id: string
          violation_type: string
        }
        Insert: {
          campus: string
          created_at?: string
          id?: string
          matched_words?: string[] | null
          original_message: string
          room_id?: string | null
          user_session_id: string
          violation_type: string
        }
        Update: {
          campus?: string
          created_at?: string
          id?: string
          matched_words?: string[] | null
          original_message?: string
          room_id?: string | null
          user_session_id?: string
          violation_type?: string
        }
        Relationships: []
      }
      rooms: {
        Row: {
          campus: string
          created_at: string
          creator_session_id: string | null
          description: string | null
          id: string
          is_private: boolean | null
          name: string
          password: string | null
          updated_at: string
        }
        Insert: {
          campus: string
          created_at?: string
          creator_session_id?: string | null
          description?: string | null
          id?: string
          is_private?: boolean | null
          name: string
          password?: string | null
          updated_at?: string
        }
        Update: {
          campus?: string
          created_at?: string
          creator_session_id?: string | null
          description?: string | null
          id?: string
          is_private?: boolean | null
          name?: string
          password?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      secret_message_replies: {
        Row: {
          author_session_id: string
          content: string
          created_at: string
          id: string
          original_message_id: string
          updated_at: string
        }
        Insert: {
          author_session_id: string
          content: string
          created_at?: string
          id?: string
          original_message_id: string
          updated_at?: string
        }
        Update: {
          author_session_id?: string
          content?: string
          created_at?: string
          id?: string
          original_message_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "secret_message_replies_original_message_id_fkey"
            columns: ["original_message_id"]
            isOneToOne: false
            referencedRelation: "secret_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      secret_messages: {
        Row: {
          author_session_id: string
          campus: string
          content: string
          created_at: string
          effect: string
          id: string
          likes: number | null
          recipient_name: string
          tone: string
          updated_at: string
        }
        Insert: {
          author_session_id: string
          campus: string
          content: string
          created_at?: string
          effect: string
          id?: string
          likes?: number | null
          recipient_name: string
          tone: string
          updated_at?: string
        }
        Update: {
          author_session_id?: string
          campus?: string
          content?: string
          created_at?: string
          effect?: string
          id?: string
          likes?: number | null
          recipient_name?: string
          tone?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_bans: {
        Row: {
          ban_reason: string
          banned_at: string
          banned_until: string
          campus: string
          id: string
          is_active: boolean | null
          user_session_id: string
        }
        Insert: {
          ban_reason: string
          banned_at?: string
          banned_until: string
          campus: string
          id?: string
          is_active?: boolean | null
          user_session_id: string
        }
        Update: {
          ban_reason?: string
          banned_at?: string
          banned_until?: string
          campus?: string
          id?: string
          is_active?: boolean | null
          user_session_id?: string
        }
        Relationships: []
      }
      user_stats: {
        Row: {
          campus: string
          created_at: string
          daily_submissions: number | null
          id: string
          last_submission_date: string | null
          session_id: string
          updated_at: string
          xp: number | null
        }
        Insert: {
          campus: string
          created_at?: string
          daily_submissions?: number | null
          id?: string
          last_submission_date?: string | null
          session_id: string
          updated_at?: string
          xp?: number | null
        }
        Update: {
          campus?: string
          created_at?: string
          daily_submissions?: number | null
          id?: string
          last_submission_date?: string | null
          session_id?: string
          updated_at?: string
          xp?: number | null
        }
        Relationships: []
      }
      user_violations: {
        Row: {
          campus: string
          created_at: string
          id: string
          last_violation_at: string
          user_session_id: string
          violation_count: number | null
          violation_type: string
        }
        Insert: {
          campus: string
          created_at?: string
          id?: string
          last_violation_at?: string
          user_session_id: string
          violation_count?: number | null
          violation_type: string
        }
        Update: {
          campus?: string
          created_at?: string
          id?: string
          last_violation_at?: string
          user_session_id?: string
          violation_count?: number | null
          violation_type?: string
        }
        Relationships: []
      }
    }
    Views: {
      public_messages: {
        Row: {
          avatar: string | null
          campus: string | null
          content: string | null
          created_at: string | null
          file_data: string | null
          id: string | null
          is_deleted: boolean | null
          mode: string | null
          pseudonym: string | null
          room_id: string | null
          session_id: string | null
          updated_at: string | null
        }
        Insert: {
          avatar?: string | null
          campus?: string | null
          content?: string | null
          created_at?: string | null
          file_data?: string | null
          id?: string | null
          is_deleted?: boolean | null
          mode?: string | null
          pseudonym?: string | null
          room_id?: string | null
          session_id?: never
          updated_at?: string | null
        }
        Update: {
          avatar?: string | null
          campus?: string | null
          content?: string | null
          created_at?: string | null
          file_data?: string | null
          id?: string | null
          is_deleted?: boolean | null
          mode?: string | null
          pseudonym?: string | null
          room_id?: string | null
          session_id?: never
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      get_game_attempts_for_entry: {
        Args: { entry_id_param: string }
        Returns: {
          created_at: string
          entry_id: string
          guess: string
          id: string
          is_correct: boolean
          player_session_hash: string
        }[]
      }
      is_user_banned: {
        Args: { campus_param: string; session_id_param: string }
        Returns: boolean
      }
      verify_guess_answer: {
        Args: {
          entry_id_param: string
          player_guess: string
          player_session_id: string
        }
        Returns: {
          is_correct: boolean
          should_mark_solved: boolean
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
