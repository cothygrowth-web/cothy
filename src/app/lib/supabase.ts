import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Try to get from environment variables first, then from localStorage
const getSupabaseUrl = () => {
  return import.meta.env.VITE_SUPABASE_URL || 
    (typeof window !== 'undefined' ? localStorage.getItem('supabase_url') : '') || '';
};

const getSupabaseKey = () => {
  return import.meta.env.VITE_SUPABASE_ANON_KEY || 
    (typeof window !== 'undefined' ? localStorage.getItem('supabase_key') : '') || '';
};

export const isSupabaseConfigured = () => {
  const url = getSupabaseUrl();
  const key = getSupabaseKey();
  return Boolean(url && key);
};

// Create a lazy getter for supabase client
let supabaseClient: SupabaseClient | null = null;

export const getSupabase = () => {
  const url = getSupabaseUrl();
  const key = getSupabaseKey();
  
  if (!url || !key) {
    throw new Error('Supabase não está configurado. Por favor, configure suas credenciais.');
  }
  
  if (!supabaseClient) {
    supabaseClient = createClient(url, key);
  }
  
  return supabaseClient;
};

// For backwards compatibility
export const supabase = new Proxy({} as SupabaseClient, {
  get(target, prop) {
    return getSupabase()[prop as keyof SupabaseClient];
  }
});

export type FormResponse = {
  id?: string;
  created_at?: string;
  
  // Sobre a Empresa
  company_name: string;
  company_meaning?: string;
  tagline?: string;
  founded_date?: string;
  role: string;
  business_description: string;
  current_stage: string;
  future_vision: string;
  
  // Atuação e Serviços
  market_reach: string;
  products_services: string;
  differentials: string;
  value_proposition: string;
  keywords: string;
  communication_channels: string[];
  
  // Público-Alvo
  target_social_class: string;
  target_age_range: string;
  target_gender: string;
  customer_doubts: string;
  desired_perception: string;
  discovery_method: string[];
  
  // Concorrência
  main_competitors: string;
  competitor_advantages?: string;
  
  // Identidade Visual
  identity_motivation: string;
  brand_personality: string[];
  top_3_personality: string;
  unwanted_personality: string;
  visual_appeal: string;
  logo_preference?: string;
  color_restrictions?: string;
  project_restrictions?: string;
  usage_materials: string[];
  
  // Personalidade & Referências
  brand_as_person: string;
  brand_references?: string;
  
  // Confirmação
  deadline_acknowledgment: boolean;
};