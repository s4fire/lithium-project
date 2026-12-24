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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      anilist_tokens: {
        Row: {
          created_at: string
          encrypted_token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          encrypted_token: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          encrypted_token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "anilist_tokens_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      channel_messages: {
        Row: {
          author: string
          body: string
          channel_id: string
          created_at: string
          episode: number | null
          id: string
          media_id: number | null
        }
        ComputedFields: never
        Insert: {
          author: string
          body: string
          channel_id: string
          created_at?: string
          episode?: number | null
          id?: string
          media_id?: number | null
        }
        Update: {
          author?: string
          body?: string
          channel_id?: string
          created_at?: string
          episode?: number | null
          id?: string
          media_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "channel_messages_author_fkey"
            columns: ["author"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "channel_messages_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "channels"
            referencedColumns: ["id"]
          },
        ]
      }
      channels: {
        Row: {
          community_id: string
          created_at: string
          episode: number | null
          id: string
          kind: string
          media_id: number | null
          name: string
          position: number
        }
        ComputedFields: never
        Insert: {
          community_id: string
          created_at?: string
          episode?: number | null
          id?: string
          kind?: string
          media_id?: number | null
          name: string
          position?: number
        }
        Update: {
          community_id?: string
          created_at?: string
          episode?: number | null
          id?: string
          kind?: string
          media_id?: number | null
          name?: string
          position?: number
        }
        Relationships: [
          {
            foreignKeyName: "channels_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
        ]
      }
      communities: {
        Row: {
          created_at: string
          created_by: string
          description: string
          id: string
          name: string
          slug: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description?: string
          id?: string
          name: string
          slug: string
          visibility?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string
          id?: string
          name?: string
          slug?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "communities_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      community_bans: {
        Row: {
          community_id: string
          created_at: string
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          community_id: string
          created_at?: string
          reason?: string
          user_id: string
        }
        Update: {
          community_id?: string
          created_at?: string
          reason?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_bans_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_bans_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      community_emojis: {
        Row: {
          community_id: string
          created_at: string
          id: string
          name: string
          path: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          community_id: string
          created_at?: string
          id?: string
          name: string
          path: string
          uploaded_by: string
        }
        Update: {
          community_id?: string
          created_at?: string
          id?: string
          name?: string
          path?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_emojis_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_emojis_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      community_members: {
        Row: {
          community_id: string
          joined_at: string
          member_id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          community_id: string
          joined_at?: string
          member_id: string
          role?: string
        }
        Update: {
          community_id?: string
          joined_at?: string
          member_id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_members_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_members_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      community_mutes: {
        Row: {
          community_id: string
          expires_at: string
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          community_id: string
          expires_at: string
          reason?: string
          user_id: string
        }
        Update: {
          community_id?: string
          expires_at?: string
          reason?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_mutes_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_mutes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      friendships: {
        Row: {
          addressee: string
          created_at: string
          id: string
          requester: string
          status: string
        }
        ComputedFields: never
        Insert: {
          addressee: string
          created_at?: string
          id?: string
          requester: string
          status?: string
        }
        Update: {
          addressee?: string
          created_at?: string
          id?: string
          requester?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "friendships_addressee_fkey"
            columns: ["addressee"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "friendships_requester_fkey"
            columns: ["requester"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          body: string
          created_at: string
          id: string
          read_at: string | null
          recipient: string
          sender: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          read_at?: string | null
          recipient: string
          sender: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          read_at?: string | null
          recipient?: string
          sender?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_recipient_fkey"
            columns: ["recipient"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_fkey"
            columns: ["sender"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mod_actions: {
        Row: {
          action: string
          actor: string | null
          community_id: string | null
          created_at: string
          expires_at: string | null
          id: string
          reason: string
          target_id: string | null
          target_type: string | null
          target_user: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor?: string | null
          community_id?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          reason?: string
          target_id?: string | null
          target_type?: string | null
          target_user?: string | null
        }
        Update: {
          action?: string
          actor?: string | null
          community_id?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          reason?: string
          target_id?: string | null
          target_type?: string | null
          target_user?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mod_actions_actor_fkey"
            columns: ["actor"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mod_actions_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mod_actions_target_user_fkey"
            columns: ["target_user"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          anilist_id: number | null
          avatar_url: string | null
          banner_url: string | null
          created_at: string
          id: string
          reduced_motion: boolean
          sound_enabled: boolean
          username: string
        }
        ComputedFields: never
        Insert: {
          anilist_id?: number | null
          avatar_url?: string | null
          banner_url?: string | null
          created_at?: string
          id: string
          reduced_motion?: boolean
          sound_enabled?: boolean
          username: string
        }
        Update: {
          anilist_id?: number | null
          avatar_url?: string | null
          banner_url?: string | null
          created_at?: string
          id?: string
          reduced_motion?: boolean
          sound_enabled?: boolean
          username?: string
        }
        Relationships: []
      }
      queue_items: {
        Row: {
          added_by: string
          created_at: string
          id: string
          media_id: number
          priority: number
          queue_id: string
          recommended_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          added_by: string
          created_at?: string
          id?: string
          media_id: number
          priority?: number
          queue_id: string
          recommended_by?: string | null
          status?: string
        }
        Update: {
          added_by?: string
          created_at?: string
          id?: string
          media_id?: number
          priority?: number
          queue_id?: string
          recommended_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "queue_items_added_by_fkey"
            columns: ["added_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "queue_items_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "queue_items_recommended_by_fkey"
            columns: ["recommended_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      queue_members: {
        Row: {
          added_by: string | null
          member_id: string
          queue_id: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          member_id: string
          queue_id: string
        }
        Update: {
          added_by?: string | null
          member_id?: string
          queue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "queue_members_added_by_fkey"
            columns: ["added_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "queue_members_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "queue_members_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "queues"
            referencedColumns: ["id"]
          },
        ]
      }
      queues: {
        Row: {
          created_at: string
          id: string
          name: string
          owner_id: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          owner_id: string
          visibility: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          owner_id?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "queues_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      recommendations: {
        Row: {
          anilist_media_id: number
          created_at: string
          id: string
          note: string | null
          reason_tags: string[]
          recipient: string
          sender: string
          similar_to_media_id: number | null
          status: string
        }
        ComputedFields: never
        Insert: {
          anilist_media_id: number
          created_at?: string
          id?: string
          note?: string | null
          reason_tags?: string[]
          recipient: string
          sender: string
          similar_to_media_id?: number | null
          status?: string
        }
        Update: {
          anilist_media_id?: number
          created_at?: string
          id?: string
          note?: string | null
          reason_tags?: string[]
          recipient?: string
          sender?: string
          similar_to_media_id?: number | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "recommendations_recipient_fkey"
            columns: ["recipient"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recommendations_sender_fkey"
            columns: ["sender"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reports: {
        Row: {
          closed_at: string | null
          community_id: string | null
          created_at: string
          id: string
          reason: string
          reporter: string
          status: string
          target_id: string
          target_type: string
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          community_id?: string | null
          created_at?: string
          id?: string
          reason: string
          reporter: string
          status?: string
          target_id: string
          target_type: string
        }
        Update: {
          closed_at?: string | null
          community_id?: string | null
          created_at?: string
          id?: string
          reason?: string
          reporter?: string
          status?: string
          target_id?: string
          target_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "reports_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_reporter_fkey"
            columns: ["reporter"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      site_bans: {
        Row: {
          created_at: string
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          reason?: string
          user_id: string
        }
        Update: {
          created_at?: string
          reason?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "site_bans_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      thread_posts: {
        Row: {
          author: string
          body: string
          created_at: string
          episode_tag: number | null
          id: string
          thread_id: string
        }
        ComputedFields: never
        Insert: {
          author: string
          body: string
          created_at?: string
          episode_tag?: number | null
          id?: string
          thread_id: string
        }
        Update: {
          author?: string
          body?: string
          created_at?: string
          episode_tag?: number | null
          id?: string
          thread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "thread_posts_author_fkey"
            columns: ["author"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "thread_posts_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "threads"
            referencedColumns: ["id"]
          },
        ]
      }
      threads: {
        Row: {
          created_at: string
          created_by: string
          episode: number | null
          id: string
          media_id: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          episode?: number | null
          id?: string
          media_id: number
          title: string
        }
        Update: {
          created_at?: string
          created_by?: string
          episode?: number | null
          id?: string
          media_id?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "threads_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_blocks: {
        Row: {
          blocked: string
          blocker: string
          created_at: string
        }
        ComputedFields: never
        Insert: {
          blocked: string
          blocker: string
          created_at?: string
        }
        Update: {
          blocked?: string
          blocker?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_blocks_blocked_fkey"
            columns: ["blocked"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_blocks_blocker_fkey"
            columns: ["blocker"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          role: string
          user_id: string
        }
        Update: {
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      lithium_blocked: { Args: { a: string; b: string }; Returns: boolean }
      lithium_community_member: { Args: { c: string }; Returns: boolean }
      lithium_community_mod: { Args: { c: string }; Returns: boolean }
      lithium_friends: { Args: { a: string; b: string }; Returns: boolean }
      lithium_is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      lithium_queue_access: { Args: { q: string }; Returns: boolean }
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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