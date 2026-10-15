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
          statement: string
          status: string
          user_id: string
          website: string
        }
        Insert: {
          biography?: string
          contact_email?: string
          created_at?: string
          display_name: string
          location?: string
          statement?: string
          status?: string
          user_id: string
          website?: string
        }
        Update: {
          biography?: string
          contact_email?: string
          created_at?: string
          display_name?: string
          location?: string
          statement?: string
          status?: string
          user_id?: string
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
      portfolio_works: {
        Row: {
          created_at: string
          dimensions: string
          id: string
          image_path: string
          media: string
          medium_category: string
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
          created_at?: string
          dimensions?: string
          id?: string
          image_path: string
          media?: string
          medium_category?: string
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
          created_at?: string
          dimensions?: string
          id?: string
          image_path?: string
          media?: string
          medium_category?: string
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
      submissions: {
        Row: {
          amount_cents: number
          artist_name: string
          artist_statement: string
          biography: string
          created_at: string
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
          id?: string
          image_count?: number
          paid_at?: string | null
          payment_status?: string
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
