/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TELEGRAM_BOT_TOKEN?: string;
  readonly VITE_WEB_APP_URL?: string;
  readonly VITE_WEBHOOK_URL?: string;
  readonly VITE_OPENAI_API_KEY?: string;
  readonly VITE_AI_MODEL?: string;
  readonly VITE_AI_ANALYSIS_FREQUENCY?: string;
  readonly DEV: boolean;
  readonly PROD: boolean;
  readonly MODE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

