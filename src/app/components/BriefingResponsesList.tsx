import { useState, useEffect } from 'react';
import { Calendar, Building2, Globe, Users, Target, Palette, Mail, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { getSupabase, isSupabaseConfigured, type FormResponse } from '../lib/supabase';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function BriefingResponsesList() {
  const [responses, setResponses] = useState<FormResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchResponses();
  }, []);

  const fetchResponses = async () => {
    try {
      const { data, error } = await getSupabase()
        .from('briefing_responses')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setResponses(data || []);
    } catch (error) {
      console.error('Erro ao carregar respostas:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-5xl mx-auto">
        <div className="bg-black border border-white/10 rounded-lg p-12 text-center">
          <p className="text-white/60">Carregando briefings...</p>
        </div>
      </div>
    );
  }

  if (responses.length === 0) {
    return (
      <div className="w-full max-w-5xl mx-auto">
        <div className="bg-black border border-white/10 rounded-lg p-12 text-center">
          <Building2 className="w-12 h-12 text-white/40 mx-auto mb-4" />
          <p className="text-white/60">Nenhum briefing recebido ainda.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl text-white font-medium">Briefings Recebidos</h2>
        <div className="bg-white/10 text-white px-4 py-2 rounded-lg text-sm">
          {responses.length} {responses.length === 1 ? 'briefing' : 'briefings'}
        </div>
      </div>

      {responses.map((response) => (
        <div key={response.id} className="bg-black border border-white/10 rounded-lg overflow-hidden">
          <div className="bg-white/5 px-6 py-6 border-b border-white/10">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <h3 className="text-2xl font-medium text-white">{response.company_name}</h3>
                <div className="flex items-center gap-2 text-sm text-white/60">
                  <Building2 className="w-4 h-4" />
                  <span>{response.role}</span>
                </div>
                {response.created_at && (
                  <div className="flex items-center gap-2 text-sm text-white/40">
                    <Calendar className="w-4 h-4" />
                    <span>
                      Recebido em {format(new Date(response.created_at), "dd 'de' MMMM 'de' yyyy 'às' HH:mm", {
                        locale: ptBR,
                      })}
                    </span>
                  </div>
                )}
              </div>
              <div className="bg-white text-black px-3 py-1 rounded text-sm font-medium">
                {response.current_stage}
              </div>
            </div>
          </div>

          <div className="pt-6 px-6 pb-6">
            <Accordion type="single" collapsible className="w-full">
              {/* Sobre a Empresa */}
              <AccordionItem value="company">
                <AccordionTrigger className="hover:no-underline text-white">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-white/60" />
                    <span className="font-semibold">Sobre a Empresa</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4 pt-2">
                    {response.company_meaning && (
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-1">Significado/História da Marca</p>
                        <p className="text-white/60">{response.company_meaning}</p>
                      </div>
                    )}
                    {response.tagline && (
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-1">Tagline/Slogan</p>
                        <p className="text-white/60 italic">"{response.tagline}"</p>
                      </div>
                    )}
                    {response.founded_date && (
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-1">Data de Fundação</p>
                        <p className="text-white/60">{response.founded_date}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">Descrição do Negócio</p>
                      <p className="text-white/60">{response.business_description}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">Visão de Futuro</p>
                      <p className="text-white/60">{response.future_vision}</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Atuação e Serviços */}
              <AccordionItem value="services">
                <AccordionTrigger className="hover:no-underline text-white">
                  <div className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-white/60" />
                    <span className="font-semibold">Atuação e Serviços</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4 pt-2">
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">Abrangência</p>
                      <div className="inline-block bg-white/10 text-white px-2 py-1 rounded text-sm">{response.market_reach}</div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">Produtos/Serviços</p>
                      <p className="text-white/60">{response.products_services}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">Diferenciais</p>
                      <p className="text-white/60">{response.differentials}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">Proposta de Valor</p>
                      <p className="text-white/60">{response.value_proposition}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">Palavras-chave</p>
                      <p className="text-white/60">{response.keywords}</p>
                    </div>
                    {response.communication_channels && response.communication_channels.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-2">Canais de Comunicação</p>
                        <div className="flex flex-wrap gap-2">
                          {response.communication_channels.map((channel) => (
                            <span key={channel} className="bg-white/10 text-white px-2 py-1 rounded text-sm">{channel}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Público-Alvo */}
              <AccordionItem value="target">
                <AccordionTrigger className="hover:no-underline text-white">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-white/60" />
                    <span className="font-semibold">Público-Alvo</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4 pt-2">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-1">Classe Social</p>
                        <p className="text-white/60">{response.target_social_class}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-1">Faixa Etária</p>
                        <p className="text-white/60">{response.target_age_range}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-1">Gênero</p>
                        <p className="text-white/60">{response.target_gender}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">Principais Dúvidas dos Clientes</p>
                      <p className="text-white/60">{response.customer_doubts}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">Percepção Desejada</p>
                      <p className="text-white/60">{response.desired_perception}</p>
                    </div>
                    {response.discovery_method && response.discovery_method.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-2">Como os Clientes Devem Encontrar a Marca</p>
                        <div className="flex flex-wrap gap-2">
                          {response.discovery_method.map((method) => (
                            <span key={method} className="bg-white/10 text-white px-2 py-1 rounded text-sm">{method}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Concorrência */}
              <AccordionItem value="competition">
                <AccordionTrigger className="hover:no-underline text-white">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-white/60" />
                    <span className="font-semibold">Concorrência</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4 pt-2">
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">Principais Concorrentes</p>
                      <p className="text-white/60">{response.main_competitors}</p>
                    </div>
                    {response.competitor_advantages && (
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-1">Vantagens dos Concorrentes</p>
                        <p className="text-white/60">{response.competitor_advantages}</p>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Identidade Visual */}
              <AccordionItem value="visual">
                <AccordionTrigger className="hover:no-underline text-white">
                  <div className="flex items-center gap-2">
                    <Palette className="w-5 h-5 text-white/60" />
                    <span className="font-semibold">Identidade Visual</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4 pt-2">
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">Motivação para o Projeto</p>
                      <p className="text-white/60">{response.identity_motivation}</p>
                    </div>
                    {response.brand_personality && response.brand_personality.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-2">Personalidade da Marca</p>
                        <div className="flex flex-wrap gap-2">
                          {response.brand_personality.map((trait) => (
                            <span key={trait} className="border border-white/20 bg-transparent text-white px-2 py-1 rounded text-sm">{trait}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">Top 3 Características</p>
                      <p className="text-white/60 font-medium">{response.top_3_personality}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">Como NÃO deve ser percebida</p>
                      <p className="text-white/60">{response.unwanted_personality}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">O que encanta em uma identidade visual</p>
                      <p className="text-white/60">{response.visual_appeal}</p>
                    </div>
                    {response.logo_preference && (
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-1">Preferência de Logo</p>
                        <p className="text-white/60">{response.logo_preference}</p>
                      </div>
                    )}
                    {response.color_restrictions && (
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-1">Cores a Evitar</p>
                        <p className="text-white/60">{response.color_restrictions}</p>
                      </div>
                    )}
                    {response.project_restrictions && (
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-1">Elementos a Evitar</p>
                        <p className="text-white/60">{response.project_restrictions}</p>
                      </div>
                    )}
                    {response.usage_materials && response.usage_materials.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-2">Materiais de Uso</p>
                        <div className="flex flex-wrap gap-2">
                          {response.usage_materials.map((material) => (
                            <span key={material} className="bg-white/10 text-white px-2 py-1 rounded text-sm">{material}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Personalidade & Referências */}
              <AccordionItem value="personality">
                <AccordionTrigger className="hover:no-underline text-white">
                  <div className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-white/60" />
                    <span className="font-semibold">Personalidade & Referências</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4 pt-2">
                    <div>
                      <p className="text-sm font-medium text-white/80 mb-1">Se a marca fosse uma pessoa...</p>
                      <p className="text-white/60 whitespace-pre-wrap">{response.brand_as_person}</p>
                    </div>
                    {response.brand_references && (
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-1">Referências</p>
                        <p className="text-white/60 whitespace-pre-wrap">{response.brand_references}</p>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            {/* Confirmation Badge */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2">
                {response.deadline_acknowledgment ? (
                  <>
                    <span className="bg-white text-black px-3 py-1 rounded text-sm font-medium">✓ Prazo Confirmado</span>
                    <span className="text-sm text-white/60">Cliente ciente do início do prazo</span>
                  </>
                ) : (
                  <span className="bg-white/10 text-white px-3 py-1 rounded text-sm">Prazo não confirmado</span>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}