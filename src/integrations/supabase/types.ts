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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      compliance_alerts: {
        Row: {
          circular_id: string
          created_at: string
          dispatched_email: boolean
          dispatched_slack: boolean
          dispatched_whatsapp: boolean
          id: string
          read: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          circular_id: string
          created_at?: string
          dispatched_email?: boolean
          dispatched_slack?: boolean
          dispatched_whatsapp?: boolean
          id?: string
          read?: boolean
          user_id: string
        }
        Update: {
          circular_id?: string
          created_at?: string
          dispatched_email?: boolean
          dispatched_slack?: boolean
          dispatched_whatsapp?: boolean
          id?: string
          read?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "compliance_alerts_circular_id_fkey"
            columns: ["circular_id"]
            isOneToOne: false
            referencedRelation: "compliance_circulars"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_circulars: {
        Row: {
          body: string | null
          country: string
          created_at: string
          deadline: string | null
          fingerprint: string
          id: string
          last_artifact_id: string | null
          last_crawled_at: string | null
          published_at: string | null
          regulator: string
          severity: string
          source_url: string
          summary: string | null
          title: string
          topics: string[]
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          country: string
          created_at?: string
          deadline?: string | null
          fingerprint: string
          id?: string
          last_artifact_id?: string | null
          last_crawled_at?: string | null
          published_at?: string | null
          regulator: string
          severity?: string
          source_url: string
          summary?: string | null
          title: string
          topics?: string[]
        }
        Update: {
          body?: string | null
          country?: string
          created_at?: string
          deadline?: string | null
          fingerprint?: string
          id?: string
          last_artifact_id?: string | null
          last_crawled_at?: string | null
          published_at?: string | null
          regulator?: string
          severity?: string
          source_url?: string
          summary?: string | null
          title?: string
          topics?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "compliance_circulars_last_artifact_id_fkey"
            columns: ["last_artifact_id"]
            isOneToOne: false
            referencedRelation: "crawl_artifacts"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_subscriptions: {
        Row: {
          channel_email: string | null
          channel_slack_webhook: string | null
          channel_whatsapp: string | null
          countries: string[]
          created_at: string
          digest_frequency: string
          id: string
          is_active: boolean
          organization_name: string
          regulators: string[]
          severity_threshold: string
          topics: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          channel_email?: string | null
          channel_slack_webhook?: string | null
          channel_whatsapp?: string | null
          countries?: string[]
          created_at?: string
          digest_frequency?: string
          id?: string
          is_active?: boolean
          organization_name: string
          regulators?: string[]
          severity_threshold?: string
          topics?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          channel_email?: string | null
          channel_slack_webhook?: string | null
          channel_whatsapp?: string | null
          countries?: string[]
          created_at?: string
          digest_frequency?: string
          id?: string
          is_active?: boolean
          organization_name?: string
          regulators?: string[]
          severity_threshold?: string
          topics?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          created_at: string
          email: string
          first_name: string
          id: string
          last_name: string
          message: string | null
          organization: string | null
          solution_interest: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          first_name: string
          id?: string
          last_name: string
          message?: string | null
          organization?: string | null
          solution_interest?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          message?: string | null
          organization?: string | null
          solution_interest?: string | null
        }
        Relationships: []
      }
      crawl_artifacts: {
        Row: {
          byte_size: number
          captured_at: string
          circular_id: string | null
          content_sha256: string
          country: string
          crawl_run_id: string | null
          created_at: string
          id: string
          regulator: string
          source_type: string
          source_url: string
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          byte_size?: number
          captured_at?: string
          circular_id?: string | null
          content_sha256: string
          country: string
          crawl_run_id?: string | null
          created_at?: string
          id?: string
          regulator: string
          source_type?: string
          source_url: string
          storage_path: string
        }
        Update: {
          byte_size?: number
          captured_at?: string
          circular_id?: string | null
          content_sha256?: string
          country?: string
          crawl_run_id?: string | null
          created_at?: string
          id?: string
          regulator?: string
          source_type?: string
          source_url?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "crawl_artifacts_circular_id_fkey"
            columns: ["circular_id"]
            isOneToOne: false
            referencedRelation: "compliance_circulars"
            referencedColumns: ["id"]
          },
        ]
      }
      crawl_runs: {
        Row: {
          artifacts_stored: number
          circulars_inserted: number
          countries: string[]
          errors: NonNullable<Json>
          finished_at: string | null
          id: string
          mode: string
          pages_scraped: number
          pdfs_scraped: number
          started_at: string
          status: string
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          artifacts_stored?: number
          circulars_inserted?: number
          countries?: string[]
          errors?: NonNullable<Json>
          finished_at?: string | null
          id?: string
          mode?: string
          pages_scraped?: number
          pdfs_scraped?: number
          started_at?: string
          status?: string
          triggered_by?: string | null
        }
        Update: {
          artifacts_stored?: number
          circulars_inserted?: number
          countries?: string[]
          errors?: NonNullable<Json>
          finished_at?: string | null
          id?: string
          mode?: string
          pages_scraped?: number
          pdfs_scraped?: number
          started_at?: string
          status?: string
          triggered_by?: string | null
        }
        Relationships: []
      }
      demo_bookings: {
        Row: {
          created_at: string
          demo_date: string
          email: string
          id: string
          message: string | null
          name: string
          organization: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          demo_date: string
          email: string
          id?: string
          message?: string | null
          name: string
          organization?: string | null
        }
        Update: {
          created_at?: string
          demo_date?: string
          email?: string
          id?: string
          message?: string | null
          name?: string
          organization?: string | null
        }
        Relationships: []
      }
      email_otp_codes: {
        Row: {
          code: string
          created_at: string
          email: string
          expires_at: string
          id: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          email: string
          expires_at: string
          id?: string
          verified?: boolean
        }
        Update: {
          code?: string
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          verified?: boolean
        }
        Relationships: []
      }
      profiles: {
        Row: {
          country: string | null
          created_at: string
          full_name: string | null
          id: string
          job_title: string | null
          organization: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          job_title?: string | null
          organization?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          country?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          job_title?: string | null
          organization?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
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
