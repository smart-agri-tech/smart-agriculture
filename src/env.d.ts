/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  readonly VITE_COMPLIANCE_CHECK_ENABLED?: string;
  /** Field Log product page: the Telegram bot link (button hidden when unset) and the console URL. */
  readonly VITE_FIELD_LOG_BOT_URL?: string;
  readonly VITE_FIELD_LOG_APP_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
