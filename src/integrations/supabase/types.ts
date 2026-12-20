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
      audit_logs: {
        Row: {
          action: string
          actor_email: string | null
          actor_user_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          metadata: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_user_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          metadata?: NonNullable<Json>
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_user_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          metadata?: NonNullable<Json>
        }
        Relationships: []
      }
      bundles: {
        Row: {
          active: boolean
          cost_pesewas: number
          created_at: string
          data_amount_mb: number
          description: string
          featured: boolean
          id: string
          instant_processing: boolean
          name: string
          network_id: string
          price_pesewas: number
          sort_order: number
          updated_at: string
          validity: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          cost_pesewas?: number
          created_at?: string
          data_amount_mb: number
          description: string
          featured?: boolean
          id?: string
          instant_processing?: boolean
          name: string
          network_id: string
          price_pesewas: number
          sort_order?: number
          updated_at?: string
          validity: string
        }
        Update: {
          active?: boolean
          cost_pesewas?: number
          created_at?: string
          data_amount_mb?: number
          description?: string
          featured?: boolean
          id?: string
          instant_processing?: boolean
          name?: string
          network_id?: string
          price_pesewas?: number
          sort_order?: number
          updated_at?: string
          validity?: string
        }
        Relationships: [
          {
            foreignKeyName: "bundles_network_id_fkey"
            columns: ["network_id"]
            isOneToOne: false
            referencedRelation: "networks"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          staff_notes: string | null
          status: Database["public"]["Enums"]["customer_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          staff_notes?: string | null
          status?: Database["public"]["Enums"]["customer_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          staff_notes?: string | null
          status?: Database["public"]["Enums"]["customer_status"]
          updated_at?: string
        }
        Relationships: []
      }
      fulfilment_jobs: {
        Row: {
          attempt_count: number
          created_at: string
          id: string
          idempotency_key: string
          last_error: string | null
          max_attempts: number
          next_retry_at: string | null
          order_id: string
          status: Database["public"]["Enums"]["fulfilment_status"]
          supplier_reference: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          created_at?: string
          id?: string
          idempotency_key: string
          last_error?: string | null
          max_attempts?: number
          next_retry_at?: string | null
          order_id: string
          status?: Database["public"]["Enums"]["fulfilment_status"]
          supplier_reference?: string | null
          updated_at?: string
        }
        Update: {
          attempt_count?: number
          created_at?: string
          id?: string
          idempotency_key?: string
          last_error?: string | null
          max_attempts?: number
          next_retry_at?: string | null
          order_id?: string
          status?: Database["public"]["Enums"]["fulfilment_status"]
          supplier_reference?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fulfilment_jobs_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      integration_settings: {
        Row: {
          id: number
          payment_enabled: boolean
          payment_mode: string
          payment_provider: string
          supplier_base_url: string | null
          supplier_enabled: boolean
          supplier_timeout_ms: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number
          payment_enabled?: boolean
          payment_mode?: string
          payment_provider?: string
          supplier_base_url?: string | null
          supplier_enabled?: boolean
          supplier_timeout_ms?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: number
          payment_enabled?: boolean
          payment_mode?: string
          payment_provider?: string
          supplier_base_url?: string | null
          supplier_enabled?: boolean
          supplier_timeout_ms?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      networks: {
        Row: {
          active: boolean
          brand_color: string
          created_at: string
          description: string
          id: string
          name: string
          short_name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          brand_color: string
          created_at?: string
          description: string
          id?: string
          name: string
          short_name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          brand_color?: string
          created_at?: string
          description?: string
          id?: string
          name?: string
          short_name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          channel: string
          created_at: string
          destination: string | null
          error_message: string | null
          event_type: string
          id: string
          order_id: string | null
          provider_message_id: string | null
          related_reference: string | null
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          created_at?: string
          destination?: string | null
          error_message?: string | null
          event_type: string
          id?: string
          order_id?: string | null
          provider_message_id?: string | null
          related_reference?: string | null
          sent_at?: string | null
          status: string
        }
        Update: {
          channel?: string
          created_at?: string
          destination?: string | null
          error_message?: string | null
          event_type?: string
          id?: string
          order_id?: string | null
          provider_message_id?: string | null
          related_reference?: string | null
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          bundle_id: string
          bundle_name: string
          completed_at: string | null
          cost_pesewas: number
          created_at: string
          currency: string
          customer_id: string
          data_amount_mb: number
          failure_reason: string | null
          id: string
          idempotency_key: string
          investigated_at: string | null
          investigated_by: string | null
          investigation_note: string | null
          network_id: string
          network_name: string
          paid_at: string | null
          payment_access_code: string | null
          payment_authorization_url: string | null
          payment_provider: string | null
          payment_reference: string | null
          recipient_phone: string
          reference: string
          status: Database["public"]["Enums"]["order_status"]
          total_pesewas: number
          updated_at: string
          validity: string
        }
        ComputedFields: never
        Insert: {
          bundle_id: string
          bundle_name: string
          completed_at?: string | null
          cost_pesewas?: number
          created_at?: string
          currency?: string
          customer_id: string
          data_amount_mb: number
          failure_reason?: string | null
          id?: string
          idempotency_key: string
          investigated_at?: string | null
          investigated_by?: string | null
          investigation_note?: string | null
          network_id: string
          network_name: string
          paid_at?: string | null
          payment_access_code?: string | null
          payment_authorization_url?: string | null
          payment_provider?: string | null
          payment_reference?: string | null
          recipient_phone: string
          reference: string
          status?: Database["public"]["Enums"]["order_status"]
          total_pesewas: number
          updated_at?: string
          validity: string
        }
        Update: {
          bundle_id?: string
          bundle_name?: string
          completed_at?: string | null
          cost_pesewas?: number
          created_at?: string
          currency?: string
          customer_id?: string
          data_amount_mb?: number
          failure_reason?: string | null
          id?: string
          idempotency_key?: string
          investigated_at?: string | null
          investigated_by?: string | null
          investigation_note?: string | null
          network_id?: string
          network_name?: string
          paid_at?: string | null
          payment_access_code?: string | null
          payment_authorization_url?: string | null
          payment_provider?: string | null
          payment_reference?: string | null
          recipient_phone?: string
          reference?: string
          status?: Database["public"]["Enums"]["order_status"]
          total_pesewas?: number
          updated_at?: string
          validity?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_bundle_id_fkey"
            columns: ["bundle_id"]
            isOneToOne: false
            referencedRelation: "bundles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "admin_customer_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_network_id_fkey"
            columns: ["network_id"]
            isOneToOne: false
            referencedRelation: "networks"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount_pesewas: number
          created_at: string
          currency: string
          failure_reason: string | null
          id: string
          order_id: string
          provider: string
          provider_payload: Json | null
          provider_reference: string
          provider_transaction_id: string | null
          status: Database["public"]["Enums"]["payment_status"]
          verified_at: string | null
          webhook_received_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount_pesewas: number
          created_at?: string
          currency: string
          failure_reason?: string | null
          id?: string
          order_id: string
          provider: string
          provider_payload?: Json | null
          provider_reference: string
          provider_transaction_id?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          verified_at?: string | null
          webhook_received_at?: string | null
        }
        Update: {
          amount_pesewas?: number
          created_at?: string
          currency?: string
          failure_reason?: string | null
          id?: string
          order_id?: string
          provider?: string
          provider_payload?: Json | null
          provider_reference?: string
          provider_transaction_id?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          verified_at?: string | null
          webhook_received_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_limit_windows: {
        Row: {
          attempt_count: number
          key: string
          updated_at: string
          window_started_at: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          key: string
          updated_at?: string
          window_started_at?: string
        }
        Update: {
          attempt_count?: number
          key?: string
          updated_at?: string
          window_started_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          announcement: string | null
          business_name: string
          id: number
          support_email: string | null
          support_phone: string | null
          tagline: string
          updated_at: string
          whatsapp_number: string | null
        }
        ComputedFields: never
        Insert: {
          announcement?: string | null
          business_name?: string
          id?: number
          support_email?: string | null
          support_phone?: string | null
          tagline?: string
          updated_at?: string
          whatsapp_number?: string | null
        }
        Update: {
          announcement?: string | null
          business_name?: string
          id?: number
          support_email?: string | null
          support_phone?: string | null
          tagline?: string
          updated_at?: string
          whatsapp_number?: string | null
        }
        Relationships: []
      }
      support_submissions: {
        Row: {
          bot_trap: boolean
          created_at: string
          email: string
          id: string
          message: string
          name: string
          order_id: string | null
          phone: string | null
          reference: string
          status: Database["public"]["Enums"]["support_status"]
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bot_trap?: boolean
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          order_id?: string | null
          phone?: string | null
          reference: string
          status?: Database["public"]["Enums"]["support_status"]
          subject: string
          updated_at?: string
        }
        Update: {
          bot_trap?: boolean
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          order_id?: string | null
          phone?: string | null
          reference?: string
          status?: Database["public"]["Enums"]["support_status"]
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_submissions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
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
          role: Database["public"]["Enums"]["app_role"]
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
      admin_customer_summary: {
        Row: {
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string | null
          last_order_at: string | null
          order_count: number | null
          staff_notes: string | null
          status: Database["public"]["Enums"]["customer_status"] | null
          total_spent_pesewas: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      admin_daily_sales: {
        Args: { day_count: number }
        Returns: {
          order_count: number
          revenue_pesewas: number
          sales_day: string
        }[]
      }
      admin_order_metrics: {
        Args: Record<PropertyKey, never>
        Returns: {
          estimated_profit_pesewas: number
          failed_orders: number
          pending_orders: number
          successful_orders: number
          total_customers: number
          total_orders: number
          total_revenue_pesewas: number
        }[]
      }
      confirm_order_payment: {
        Args: {
          p_amount_pesewas: number
          p_currency: string
          p_order_id: string
          p_payload: Json
          p_provider: string
          p_provider_reference: string
          p_provider_transaction_id: string
        }
        Returns: boolean
      }
      consume_rate_limit: {
        Args: { p_key: string; p_limit: number; p_window_seconds: number }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      record_fulfilment_result: {
        Args: {
          p_error: string
          p_order_id: string
          p_success: boolean
          p_supplier_reference: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "staff"
      customer_status: "active" | "restricted"
      fulfilment_status: "queued" | "processing" | "completed" | "failed"
      order_status:
        | "awaiting_payment"
        | "payment_failed"
        | "paid"
        | "processing"
        | "completed"
        | "failed"
        | "cancelled"
      payment_status: "pending" | "success" | "failed"
      support_status: "new" | "open" | "resolved"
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
      app_role: ["admin", "staff"],
      customer_status: ["active", "restricted"],
      fulfilment_status: ["queued", "processing", "completed", "failed"],
      order_status: [
        "awaiting_payment",
        "payment_failed",
        "paid",
        "processing",
        "completed",
        "failed",
        "cancelled",
      ],
      payment_status: ["pending", "success", "failed"],
      support_status: ["new", "open", "resolved"],
    },
  },
} as const
