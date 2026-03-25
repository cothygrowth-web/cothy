import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Alert, AlertDescription } from './ui/alert';
import { Database, AlertCircle, CheckCircle2 } from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';

export function SupabaseSetup({ onConfigured }: { onConfigured: () => void }) {
  const [url, setUrl] = useState('');
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  const [showInstructions, setShowInstructions] = useState(false);

  const handleSave = () => {
    if (!url || !key) {
      setError('Por favor, preencha ambos os campos.');
      return;
    }

    if (!url.startsWith('https://') || !url.includes('.supabase.co')) {
      setError('URL do Supabase inválida. Deve começar com https:// e conter .supabase.co');
      return;
    }

    localStorage.setItem('supabase_url', url);
    localStorage.setItem('supabase_key', key);
    
    setError('');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-black py-12 px-4 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-black border border-white/10 rounded-lg p-8">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Database className="w-8 h-8 text-white" />
            <h2 className="text-2xl font-medium text-white">Configuração do Supabase</h2>
          </div>
          <p className="text-white/60 text-sm">
            Configure suas credenciais do Supabase para começar a coletar briefings.
          </p>
        </div>

        <div className="space-y-6">
          {!showInstructions ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="supabase_url">URL do Projeto Supabase *</Label>
                <Input
                  id="supabase_url"
                  type="url"
                  placeholder="https://seu-projeto.supabase.co"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="supabase_key">Chave Anon/Public do Supabase *</Label>
                <Input
                  id="supabase_key"
                  type="password"
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                  value={key}
                  onChange={(e) => setKey(e.target.value)}
                />
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-red-500" />
                    <p className="text-sm text-red-500">{error}</p>
                  </div>
                </div>
              )}

              <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-white/60 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-white/60">
                    Suas credenciais serão armazenadas localmente no navegador. Configure a tabela{' '}
                    <code className="bg-white/10 px-1 rounded text-white">briefing_responses</code>{' '}
                    no Supabase antes de usar.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={handleSave} className="flex-1">
                  Salvar Configuração
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowInstructions(true)}
                >
                  Ver Instruções
                </Button>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Como Configurar o Supabase</h3>
                
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium mb-1 text-white">1. Crie um projeto no Supabase</p>
                    <p className="text-white/60">
                      Acesse{' '}
                      <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-white underline">
                        supabase.com
                      </a>{' '}
                      e crie um novo projeto.
                    </p>
                  </div>

                  <div>
                    <p className="font-medium mb-1 text-white">
                      2. Crie a tabela <code className="bg-white/10 px-1 rounded">briefing_responses</code>
                    </p>
                    <p className="text-white/60 mb-2">No SQL Editor do Supabase, execute este comando:</p>
                    <pre className="bg-white/5 border border-white/10 text-white/80 p-4 rounded text-xs overflow-x-auto">
{`CREATE TABLE briefing_responses (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  
  company_name text NOT NULL,
  company_meaning text,
  tagline text,
  founded_date text,
  role text NOT NULL,
  business_description text NOT NULL,
  current_stage text NOT NULL,
  future_vision text NOT NULL,
  
  market_reach text NOT NULL,
  products_services text NOT NULL,
  differentials text NOT NULL,
  value_proposition text NOT NULL,
  keywords text NOT NULL,
  communication_channels text[] DEFAULT '{}',
  
  target_social_class text NOT NULL,
  target_age_range text NOT NULL,
  target_gender text NOT NULL,
  customer_doubts text NOT NULL,
  desired_perception text NOT NULL,
  discovery_method text[] DEFAULT '{}',
  
  main_competitors text NOT NULL,
  competitor_advantages text,
  
  identity_motivation text NOT NULL,
  brand_personality text[] DEFAULT '{}',
  top_3_personality text NOT NULL,
  unwanted_personality text NOT NULL,
  visual_appeal text NOT NULL,
  logo_preference text,
  color_restrictions text,
  project_restrictions text,
  usage_materials text[] DEFAULT '{}',
  
  brand_as_person text NOT NULL,
  brand_references text,
  
  deadline_acknowledgment boolean DEFAULT false
);

ALTER TABLE briefing_responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable insert for all users" ON briefing_responses
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable read for all users" ON briefing_responses
  FOR SELECT USING (true);`}
                    </pre>
                  </div>

                  <div>
                    <p className="font-medium mb-1 text-white">3. Obtenha suas credenciais</p>
                    <p className="text-white/60">Em Project Settings → API, copie:</p>
                    <ul className="list-disc list-inside text-white/60 ml-2">
                      <li>Project URL</li>
                      <li>anon/public key</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Button 
                variant="outline" 
                onClick={() => setShowInstructions(false)}
                className="w-full"
              >
                Voltar para Configuração
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}