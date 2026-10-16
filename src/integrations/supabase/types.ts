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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      artist_profiles: {
        Row: {
          biography: string
          contact_email: string
          created_at: string
          display_name: string
          location: string
          membership_environment: string
          portrait_path: string
          statement: string
          status: string
          user_id: string
          video_url: string
          website: string
        }
        Insert: {
          biography?: string
          contact_email?: string
          created_at?: string
          display_name: string
          location?: string
          membership_environment?: string
          portrait_path?: string
          statement?: string
          status?: string
          user_id: string
          video_url?: string
          website?: string
        }
        Update: {
          biography?: string
          contact_email?: string
          created_at?: string
          display_name?: string
          location?: string
          membership_environment?: string
          portrait_path?: string
          statement?: string
          status?: string
          user_id?: string
          video_url?: string
          website?: string
        }
        Relationships: []
      }
      artworks: {
        Row: {
          accepted: boolean
          created_at: string
          dimensions: string
          id: string
          image_path: string
          media: string
          medium_category: string
          orientation: string
          placement: number | null
          price_cents: number | null
          price_on_request: boolean
          size_class: string
          style: string
          subject: string
          submission_id: string
          title: string
          user_id: string
          year: number | null
        }
        Insert: {
          accepted?: boolean
          created_at?: string
          dimensions?: string
          id?: string
          image_path: string
          media?: string
          medium_category?: string
          orientation?: string
          placement?: number | null
          price_cents?: number | null
          price_on_request?: boolean
          size_class?: string
          style?: string
          subject?: string
          submission_id: string
          title: string
          user_id: string
          year?: number | null
        }
        Update: {
          accepted?: boolean
          created_at?: string
          dimensions?: string
          id?: string
          image_path?: string
          media?: string
          medium_category?: string
          orientation?: string
          placement?: number | null
          price_cents?: number | null
          price_on_request?: boolean
          size_class?: string
          style?: string
          subject?: string
          submission_id?: string
          title?: string
          user_id?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "artworks_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      collection_records: {
        Row: {
          acquired_on: string | null
          artist: string
          created_at: string
          environment: string
          id: string
          notes: string
          purchase_price_cents: number | null
          title: string
          user_id: string
        }
        Insert: {
          acquired_on?: string | null
          artist?: string
          created_at?: string
          environment?: string
          id?: string
          notes?: string
          purchase_price_cents?: number | null
          title: string
          user_id: string
        }
        Update: {
          acquired_on?: string | null
          artist?: string
          created_at?: string
          environment?: string
          id?: string
          notes?: string
          purchase_price_cents?: number | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      collector_galleries: {
        Row: {
          created_at: string
          description: string
          environment: string
          id: string
          is_public: boolean
          share_token: string
          title: string
          user_id: string
        }
        Insert: {
          created_at?: string
          description?: string
          environment?: string
          id?: string
          is_public?: boolean
          share_token?: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string
          environment?: string
          id?: string
          is_public?: boolean
          share_token?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      collector_items: {
        Row: {
          artwork_id: string
          created_at: string
          environment: string
          gallery_id: string | null
          id: string
          notes: string
          position: number
          source: string
          user_id: string
        }
        Insert: {
          artwork_id: string
          created_at?: string
          environment?: string
          gallery_id?: string | null
          id?: string
          notes?: string
          position?: number
          source: string
          user_id: string
        }
        Update: {
          artwork_id?: string
          created_at?: string
          environment?: string
          gallery_id?: string | null
          id?: string
          notes?: string
          position?: number
          source?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "collector_items_gallery_id_fkey"
            columns: ["gallery_id"]
            isOneToOne: false
            referencedRelation: "collector_galleries"
            referencedColumns: ["id"]
          },
        ]
      }
      exhibition_calls: {
        Row: {
          created_at: string
          description: string
          id: string
          image_path: string
          is_published: boolean
          name: string
          starts_at: string
          submission_deadline: string
        }
        Insert: {
          created_at?: string
          description?: string
          id?: string
          image_path?: string
          is_published?: boolean
          name: string
          starts_at: string
          submission_deadline: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          image_path?: string
          is_published?: boolean
          name?: string
          starts_at?: string
          submission_deadline?: string
        }
        Relationships: []
      }
      member_requests: {
        Row: {
          created_at: string
          details: string
          environment: string
          id: string
          kind: string
          reply: string
          status: string
          user_id: string
        }
        Insert: {
          created_at?: string
          details: string
          environment?: string
          id?: string
          kind: string
          reply?: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          details?: string
          environment?: string
          id?: string
          kind?: string
          reply?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      portfolio_visits: {
        Row: {
          artist_id: string
          id: string
          visited_on: string
          visitor_hash: string
        }
        Insert: {
          artist_id: string
          id?: string
          visited_on?: string
          visitor_hash: string
        }
        Update: {
          artist_id?: string
          id?: string
          visited_on?: string
          visitor_hash?: string
        }
        Relationships: []
      }
      portfolio_works: {
        Row: {
          collection_name: string
          created_at: string
          dimensions: string
          id: string
          image_path: string
          media: string
          medium_category: string
          membership_environment: string
          orientation: string
          price_cents: number | null
          price_on_request: boolean
          size_class: string
          style: string
          subject: string
          title: string
          user_id: string
          year: number | null
        }
        Insert: {
          collection_name?: string
          created_at?: string
          dimensions?: string
          id?: string
          image_path: string
          media?: string
          medium_category?: string
          membership_environment?: string
          orientation?: string
          price_cents?: number | null
          price_on_request?: boolean
          size_class?: string
          style?: string
          subject?: string
          title: string
          user_id: string
          year?: number | null
        }
        Update: {
          collection_name?: string
          created_at?: string
          dimensions?: string
          id?: string
          image_path?: string
          media?: string
          medium_category?: string
          membership_environment?: string
          orientation?: string
          price_cents?: number | null
          price_on_request?: boolean
          size_class?: string
          style?: string
          subject?: string
          title?: string
          user_id?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "portfolio_works_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "artist_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      saved_searches: {
        Row: {
          created_at: string
          environment: string
          id: string
          last_checked_at: string
          max_price_cents: number | null
          medium_category: string
          query: string
          title: string
          user_id: string
        }
        Insert: {
          created_at?: string
          environment?: string
          id?: string
          last_checked_at?: string
          max_price_cents?: number | null
          medium_category?: string
          query?: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          environment?: string
          id?: string
          last_checked_at?: string
          max_price_cents?: number | null
          medium_category?: string
          query?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      submissions: {
        Row: {
          amount_cents: number
          artist_name: string
          artist_statement: string
          biography: string
          created_at: string
          exhibition_call_id: string | null
          id: string
          image_count: number
          paid_at: string | null
          payment_status: string
          user_id: string
        }
        Insert: {
          amount_cents?: number
          artist_name: string
          artist_statement?: string
          biography?: string
          created_at?: string
          exhibition_call_id?: string | null
          id?: string
          image_count?: number
          paid_at?: string | null
          payment_status?: string
          user_id: string
        }
        Update: {
          amount_cents?: number
          artist_name?: string
          artist_statement?: string
          biography?: string
          created_at?: string
          exhibition_call_id?: string | null
          id?: string
          image_count?: number
          paid_at?: string | null
          payment_status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "submissions_exhibition_call_id_fkey"
            columns: ["exhibition_call_id"]
            isOneToOne: false
            referencedRelation: "exhibition_calls"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          audience: string
          cancel_at_period_end: boolean
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          price_id: string
          product_id: string
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          audience: string
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id: string
          product_id: string
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          audience?: string
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id?: string
          product_id?: string
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      membership_level: {
        Args: { audience_name: string; env: string; uid: string }
        Returns: number
      }
      record_portfolio_visit: {
        Args: { artist: string; visitor: string }
        Returns: undefined
      }
      shared_collector_gallery: { Args: { token: string }; Returns: Json }
      submission_price_cents: { Args: { n: number }; Returns: number }
    }
    Enums: {
      app_role: "admin" | "user"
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
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
