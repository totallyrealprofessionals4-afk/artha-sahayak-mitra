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
      applications: {
        Row: {
          created_at: string
          id: string
          note: string
          reference: string
          reminder_date: string | null
          scheme_id: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          note?: string
          reference?: string
          reminder_date?: string | null
          scheme_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          note?: string
          reference?: string
          reminder_date?: string | null
          scheme_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      help_request_limits: {
        Row: {
          attempts: number
          fingerprint: string
          window_start: string
        }
        Insert: {
          attempts: number
          fingerprint: string
          window_start: string
        }
        Update: {
          attempts?: number
          fingerprint?: string
          window_start?: string
        }
        Relationships: []
      }
      help_requests: {
        Row: {
          consent: boolean
          created_at: string
          first_name: string
          id: string
          language: string
          phone: string
          preferred_time: string
          scheme_id: string
          status: string
        }
        Insert: {
          consent: boolean
          created_at?: string
          first_name: string
          id: string
          language: string
          phone: string
          preferred_time?: string
          scheme_id?: string
          status?: string
        }
        Update: {
          consent?: boolean
          created_at?: string
          first_name?: string
          id?: string
          language?: string
          phone?: string
          preferred_time?: string
          scheme_id?: string
          status?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string
          created_at: string
          display_name: string
          id: string
          updated_at: string
        }
        Insert: {
          avatar_url?: string
          created_at?: string
          display_name?: string
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string
          created_at?: string
          display_name?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      report_submission_limits: {
        Row: {
          attempts: number
          fingerprint: string
          window_start: string
        }
        Insert: {
          attempts: number
          fingerprint: string
          window_start: string
        }
        Update: {
          attempts?: number
          fingerprint?: string
          window_start?: string
        }
        Relationships: []
      }
      scam_reports: {
        Row: {
          action_notes: string
          amount_lost: number | null
          category: string
          consent: boolean
          contact: string
          created_at: string
          description: string
          id: string
          incident_date: string | null
          status: string
          suspect_details: string
          updated_at: string
        }
        Insert: {
          action_notes?: string
          amount_lost?: number | null
          category: string
          consent: boolean
          contact?: string
          created_at?: string
          description: string
          id: string
          incident_date?: string | null
          status?: string
          suspect_details?: string
          updated_at?: string
        }
        Update: {
          action_notes?: string
          amount_lost?: number | null
          category?: string
          consent?: boolean
          contact?: string
          created_at?: string
          description?: string
          id?: string
          incident_date?: string | null
          status?: string
          suspect_details?: string
          updated_at?: string
        }
        Relationships: []
      }
      schemes: {
        Row: {
          active: boolean
          age_max: number | null
          age_min: number | null
          category: string
          cost: string
          created_at: string
          documents: Json
          eligibility: Json
          emoji: string
          gender: string
          id: string
          income_criteria: Json
          last_verified: string
          max_monthly_income: number | null
          name: Json
          needs_bank: boolean
          needs_student: boolean
          needs_widow: boolean
          official_url: string
          residence: string
          short_description: Json
          sort_order: number
          steps: Json
          updated_at: string
          where_to_apply: Json
        }
        Insert: {
          active?: boolean
          age_max?: number | null
          age_min?: number | null
          category: string
          cost?: string
          created_at?: string
          documents?: Json
          eligibility: Json
          emoji?: string
          gender?: string
          id: string
          income_criteria?: Json
          last_verified?: string
          max_monthly_income?: number | null
          name: Json
          needs_bank?: boolean
          needs_student?: boolean
          needs_widow?: boolean
          official_url?: string
          residence?: string
          short_description: Json
          sort_order?: number
          steps?: Json
          updated_at?: string
          where_to_apply?: Json
        }
        Update: {
          active?: boolean
          age_max?: number | null
          age_min?: number | null
          category?: string
          cost?: string
          created_at?: string
          documents?: Json
          eligibility?: Json
          emoji?: string
          gender?: string
          id?: string
          income_criteria?: Json
          last_verified?: string
          max_monthly_income?: number | null
          name?: Json
          needs_bank?: boolean
          needs_student?: boolean
          needs_widow?: boolean
          official_url?: string
          residence?: string
          short_description?: Json
          sort_order?: number
          steps?: Json
          updated_at?: string
          where_to_apply?: Json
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
      workshop_materials: {
        Row: {
          created_at: string
          created_by: string
          description: string
          file_name: string
          file_path: string
          file_size: number
          id: string
          kind: string
          language: string
          lesson_id: string
          published: boolean
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by: string
          description?: string
          file_name: string
          file_path: string
          file_size: number
          id?: string
          kind: string
          language: string
          lesson_id?: string
          published?: boolean
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string
          file_name?: string
          file_path?: string
          file_size?: number
          id?: string
          kind?: string
          language?: string
          lesson_id?: string
          published?: boolean
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      workshop_registration_limits: {
        Row: {
          attempts: number
          fingerprint: string
          window_start: string
        }
        Insert: {
          attempts: number
          fingerprint: string
          window_start: string
        }
        Update: {
          attempts?: number
          fingerprint?: string
          window_start?: string
        }
        Relationships: []
      }
      workshop_registrations: {
        Row: {
          consent: boolean
          created_at: string
          email: string
          email_status: string
          id: string
          participant_name: string
          phone: string
          session_id: string
        }
        Insert: {
          consent: boolean
          created_at?: string
          email: string
          email_status?: string
          id: string
          participant_name: string
          phone?: string
          session_id: string
        }
        Update: {
          consent?: boolean
          created_at?: string
          email?: string
          email_status?: string
          id?: string
          participant_name?: string
          phone?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workshop_registrations_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "workshop_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      workshop_sessions: {
        Row: {
          created_at: string
          id: string
          published: boolean
          starts_at: string
          title: string
          venue: string
        }
        Insert: {
          created_at?: string
          id?: string
          published?: boolean
          starts_at: string
          title: string
          venue: string
        }
        Update: {
          created_at?: string
          id?: string
          published?: boolean
          starts_at?: string
          title?: string
          venue?: string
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
      register_workshop: {
        Args: {
          p_email: string
          p_fingerprint: string
          p_id: string
          p_name: string
          p_phone: string
          p_session_id: string
        }
        Returns: string
      }
      submit_help_request: {
        Args: {
          p_fingerprint: string
          p_first_name: string
          p_id: string
          p_language: string
          p_phone: string
          p_scheme: string
          p_time: string
        }
        Returns: string
      }
      submit_scam_report: {
        Args: {
          p_amount_lost?: number
          p_category: string
          p_contact?: string
          p_description: string
          p_fingerprint: string
          p_id: string
          p_incident_date?: string
          p_suspect_details?: string
        }
        Returns: string
      }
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
