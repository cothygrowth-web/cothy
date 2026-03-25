import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { ChevronRight, ChevronLeft, Send, CheckCircle2, Building2, Globe, Users, Target, Palette, Lightbulb, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import { getSupabase, isSupabaseConfigured, type FormResponse } from '../lib/supabase';
import { toast } from 'sonner';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router';

type FormData = Omit<FormResponse, 'id' | 'created_at'>;

const STEPS = [
  { id: 1, title: 'Sobre a Empresa', icon: Building2 },
  { id: 2, title: 'Atuação e Serviços', icon: Globe },
  { id: 3, title: 'Público-Alvo', icon: Users },
  { id: 4, title: 'Concorrência', icon: Target },
  { id: 5, title: 'Identidade Visual', icon: Palette },
  { id: 6, title: 'Personalidade & Referências', icon: Lightbulb },
  { id: 7, title: 'Confirmação', icon: Check },
];

const communicationOptions = ['Site', 'LinkedIn', 'Instagram', 'E-mail', 'TikTok', 'WhatsApp', 'Facebook', 'YouTube', 'Outro'];
const discoveryOptions = ['Pesquisa no Google', 'Indicação', 'Redes Sociais', 'Anúncios', 'Evento', 'Outro'];
const personalityOptions = [
  'Inovadora', 'Tradicional', 'Sofisticada', 'Acessível', 'Moderna', 'Clássica',
  'Divertida', 'Séria', 'Jovem', 'Madura', 'Ousada', 'Conservadora',
  'Minimalista', 'Luxuosa', 'Sustentável', 'Tecnológica', 'Humanizada', 'Profissional'
];
const usageMaterialsOptions = [
  'Site', 'Redes Sociais', 'Embalagens', 'Papelaria', 'Fachada', 
  'Uniformes', 'Veículos', 'Apresentações', 'Material Impresso', 'Banners/Outdoors'
];

export function BriefingForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  const { register, handleSubmit, formState: { errors }, trigger, control, setValue, watch } = useForm<FormData>({
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      communication_channels: [],
      discovery_method: [],
      brand_personality: [],
      usage_materials: [],
      deadline_acknowledgment: false,
    }
  });

  const communicationChannels = watch('communication_channels') || [];
  const discoveryMethods = watch('discovery_method') || [];
  const brandPersonality = watch('brand_personality') || [];
  const usageMaterials = watch('usage_materials') || [];

  const progress = (currentStep / STEPS.length) * 100;

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    // Remove campos opcionais que podem não existir na tabela
    const {
      company_meaning,
      tagline,
      founded_date,
      competitor_advantages,
      logo_preference,
      color_restrictions,
      project_restrictions,
      brand_references,
      ...requiredFields
    } = data;

    // Cria objeto apenas com campos que existem na tabela
    const formResponse = {
      ...requiredFields,
      // Adiciona opcionais apenas se tiverem valor
      ...(company_meaning && { company_meaning }),
      ...(tagline && { tagline }),
      ...(founded_date && { founded_date }),
      ...(competitor_advantages && { competitor_advantages }),
      ...(logo_preference && { logo_preference }),
      ...(color_restrictions && { color_restrictions }),
      ...(project_restrictions && { project_restrictions }),
      ...(brand_references && { brand_references }),
    };

    console.log('Dados a serem enviados:', formResponse);

    try {
      if (!isSupabaseConfigured()) {
        throw new Error('Supabase não está configurado corretamente.');
      }

      const { data: insertedData, error } = await getSupabase()
        .from('briefing_responses')
        .insert([formResponse])
        .select();

      if (error) {
        console.error('Erro do Supabase:', error);
        throw error;
      }

      console.log('Briefing enviado com sucesso:', insertedData);
      setIsSuccess(true);
      toast.success('Briefing enviado com sucesso!');
    } catch (error: any) {
      console.error('Erro ao enviar briefing:', error);
      
      // Mensagem de erro mais específica
      let errorMessage = 'Erro ao enviar briefing. Por favor, tente novamente.';
      
      if (error.message?.includes('Supabase não está configurado')) {
        errorMessage = 'Configuração do Supabase inválida. Verifique suas credenciais.';
      } else if (error.code === '42P01') {
        errorMessage = 'Tabela não encontrada. Verifique se a tabela "briefing_responses" foi criada no Supabase.';
      } else if (error.code === '23502') {
        errorMessage = `Campo obrigatório faltando: ${error.message}`;
      } else if (error.message) {
        errorMessage = `Erro: ${error.message}`;
      }
      
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const validateCurrentStep = async () => {
    let fieldsToValidate: (keyof FormData)[] = [];
    
    switch (currentStep) {
      case 1:
        fieldsToValidate = ['company_name', 'role', 'business_description', 'current_stage', 'future_vision'];
        break;
      case 2:
        fieldsToValidate = ['market_reach', 'products_services', 'differentials', 'value_proposition', 'keywords'];
        break;
      case 3:
        fieldsToValidate = ['target_social_class', 'target_age_range', 'target_gender', 'customer_doubts', 'desired_perception'];
        break;
      case 4:
        fieldsToValidate = ['main_competitors'];
        break;
      case 5:
        fieldsToValidate = ['identity_motivation', 'top_3_personality', 'unwanted_personality', 'visual_appeal'];
        break;
      case 6:
        fieldsToValidate = ['brand_as_person'];
        break;
      case 7:
        fieldsToValidate = ['deadline_acknowledgment'];
        break;
    }

    return await trigger(fieldsToValidate);
  };

  const handleNext = async () => {
    const isValid = await validateCurrentStep();
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      toast.error('Por favor, preencha todos os campos obrigatórios (*)');
    }
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSuccess) {
    return (
      <div className="bg-black border border-white/10 rounded-lg overflow-hidden">
        <div className="px-8 py-16 text-center">
          <CheckCircle2 className="w-16 h-16 text-white mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">
            Briefing Recebido
          </h2>
          <p className="text-lg text-white/60 mb-8 max-w-md mx-auto">
            Obrigado por preencher o briefing. Entraremos em contato em breve.
          </p>
          
          <Button 
            onClick={() => window.location.reload()}
            className="bg-white text-black hover:bg-white/90"
          >
            Enviar Novo Briefing
          </Button>
        </div>
      </div>
    );
  }

  const CurrentIcon = STEPS[currentStep - 1].icon;

  return (
    <div className="bg-black border border-white/10 rounded-lg overflow-hidden">
      {/* Header minimalista */}
      <div className="px-6 sm:px-8 py-6 border-b border-white/10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-medium text-white">
              {STEPS[currentStep - 1].title}
            </h2>
            <p className="text-sm text-white/40 mt-1">
              {currentStep} / {STEPS.length}
            </p>
          </div>
          <CurrentIcon className="w-6 h-6 text-white/40" />
        </div>
        <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
          <div 
            className="h-full bg-white transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Form Content */}
      <div className="px-6 sm:px-8 py-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* STEP 1: Sobre a Empresa */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <Label htmlFor="company_name">Qual é o nome da sua empresa/marca? *</Label>
                <Input
                  id="company_name"
                  placeholder="Digite exatamente como deve aparecer no logo"
                  {...register('company_name', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company_meaning">O nome da marca tem algum significado ou história?</Label>
                <Textarea
                  id="company_meaning"
                  rows={3}
                  placeholder="Compartilhe a história por trás do nome..."
                  {...register('company_meaning')}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tagline">Sua marca possui tagline ou slogan?</Label>
                <Input
                  id="tagline"
                  placeholder="Ex: Just Do It"
                  {...register('tagline')}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="founded_date">Quando a empresa foi criada?</Label>
                <Input
                  id="founded_date"
                  type="text"
                  placeholder="Ex: Janeiro de 2020"
                  {...register('founded_date')}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Atualmente, qual é a sua função dentro da empresa? *</Label>
                <Input
                  id="role"
                  placeholder="Ex: CEO, Sócio, Gerente de Marketing"
                  {...register('role', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="business_description">Em poucas palavras, como você descreveria o negócio da sua empresa? *</Label>
                <Textarea
                  id="business_description"
                  rows={4}
                  placeholder="Descreva o que sua empresa faz..."
                  {...register('business_description', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="current_stage">Qual é o momento atual da sua empresa? *</Label>
                <Input
                  id="current_stage"
                  placeholder="Ex: Fase inicial, Crescimento, Consolidação, Reposicionamento"
                  {...register('current_stage', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="future_vision">Como você imagina o futuro do seu negócio? *</Label>
                <Textarea
                  id="future_vision"
                  rows={4}
                  placeholder="Onde você vê a empresa em 5 e 10 anos..."
                  {...register('future_vision', { required: 'Este campo é obrigatório' })}
                />
              </div>
            </div>
          )}

          {/* STEP 2: Atuação e Serviços */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <Label>Qual é a abrangência da sua marca hoje? *</Label>
                <Controller
                  name="market_reach"
                  control={control}
                  rules={{ required: 'Este campo é obrigatório' }}
                  render={({ field }) => (
                    <RadioGroup onValueChange={field.onChange} value={field.value}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="regional" id="regional" />
                        <Label htmlFor="regional" className="font-normal cursor-pointer">Regional</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="nacional" id="nacional" />
                        <Label htmlFor="nacional" className="font-normal cursor-pointer">Nacional</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="internacional" id="internacional" />
                        <Label htmlFor="internacional" className="font-normal cursor-pointer">Internacional</Label>
                      </div>
                    </RadioGroup>
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="products_services">Quais produtos e/ou serviços você oferece atualmente? *</Label>
                <Textarea
                  id="products_services"
                  rows={4}
                  placeholder="Liste seus principais produtos e serviços..."
                  {...register('products_services', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="differentials">O que faz o seu trabalho ser especial? *</Label>
                <Textarea
                  id="differentials"
                  rows={4}
                  placeholder="Seu diferencial em relação ao mercado..."
                  {...register('differentials', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="value_proposition">Por que as pessoas precisam do seu trabalho? *</Label>
                <Textarea
                  id="value_proposition"
                  rows={4}
                  placeholder="Problemas que resolve, valor que entrega..."
                  {...register('value_proposition', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="keywords">Quais palavras-chave definem sua empresa? *</Label>
                <Input
                  id="keywords"
                  placeholder="Ex: Inovação, Qualidade, Confiança..."
                  {...register('keywords', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-3">
                <Label>Quais meios de comunicação sua empresa possui hoje? *</Label>
                <div className="grid grid-cols-2 gap-3">
                  {communicationOptions.map((option) => {
                    const isChecked = communicationChannels.includes(option);
                    return (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox
                          id={`comm-${option}`}
                          checked={isChecked}
                          onCheckedChange={(checked) => {
                            const newValue = checked === true
                              ? [...communicationChannels, option]
                              : communicationChannels.filter(c => c !== option);
                            setValue('communication_channels', newValue, { shouldValidate: true });
                          }}
                        />
                        <Label htmlFor={`comm-${option}`} className="font-normal cursor-pointer">{option}</Label>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Público-Alvo */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <Label htmlFor="target_social_class">Público-alvo: Qual a classe social? *</Label>
                <Input
                  id="target_social_class"
                  placeholder="Ex: Classe A, B, C..."
                  {...register('target_social_class', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="target_age_range">Público-alvo: Qual a faixa etária? *</Label>
                <Input
                  id="target_age_range"
                  placeholder="Ex: 25-45 anos"
                  {...register('target_age_range', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="target_gender">Público-alvo: Qual o gênero? *</Label>
                <Input
                  id="target_gender"
                  placeholder="Ex: Todos, Masculino, Feminino..."
                  {...register('target_gender', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="customer_doubts">Quais são as principais dúvidas que seus clientes têm ao entrar em contato com sua marca? *</Label>
                <Textarea
                  id="customer_doubts"
                  rows={4}
                  placeholder="Descreva as dúvidas mais comuns..."
                  {...register('customer_doubts', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="desired_perception">Como você gostaria que seus clientes descrevessem sua empresa? *</Label>
                <Textarea
                  id="desired_perception"
                  rows={4}
                  placeholder="Ex: Confiável, inovadora, acessível..."
                  {...register('desired_perception', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-3">
                <Label>De que forma você quer que seus clientes encontrem sua marca? *</Label>
                <div className="grid grid-cols-2 gap-3">
                  {discoveryOptions.map((option) => {
                    const isChecked = discoveryMethods.includes(option);
                    return (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox
                          id={`discovery-${option}`}
                          checked={isChecked}
                          onCheckedChange={(checked) => {
                            const newValue = checked === true
                              ? [...discoveryMethods, option]
                              : discoveryMethods.filter(d => d !== option);
                            setValue('discovery_method', newValue, { shouldValidate: true });
                          }}
                        />
                        <Label htmlFor={`discovery-${option}`} className="font-normal cursor-pointer">{option}</Label>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Concorrência */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <Label htmlFor="main_competitors">Concorrentes: Quem são seus principais? *</Label>
                <Textarea
                  id="main_competitors"
                  rows={4}
                  placeholder="Liste seus principais concorrentes, se possível em ordem de importância..."
                  {...register('main_competitors', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="competitor_advantages">Concorrentes: Algum deles oferece algo que você NÃO oferece hoje?</Label>
                <Textarea
                  id="competitor_advantages"
                  rows={4}
                  placeholder="Descreva o que seus concorrentes oferecem e você não..."
                  {...register('competitor_advantages')}
                />
              </div>
            </div>
          )}

          {/* STEP 5: Identidade Visual */}
          {currentStep === 5 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <Label htmlFor="identity_motivation">O que te levou a buscar um projeto de identidade visual agora? *</Label>
                <Textarea
                  id="identity_motivation"
                  rows={4}
                  placeholder="Compartilhe sua motivação..."
                  {...register('identity_motivation', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-3">
                <Label>Sobre personalidade: como você deseja que sua marca seja percebida? *</Label>
                <div className="grid grid-cols-2 gap-3">
                  {personalityOptions.map((option) => {
                    const isChecked = brandPersonality.includes(option);
                    return (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox
                          id={`personality-${option}`}
                          checked={isChecked}
                          onCheckedChange={(checked) => {
                            const newValue = checked === true
                              ? [...brandPersonality, option]
                              : brandPersonality.filter(p => p !== option);
                            setValue('brand_personality', newValue, { shouldValidate: true });
                          }}
                        />
                        <Label htmlFor={`personality-${option}`} className="font-normal cursor-pointer">{option}</Label>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="top_3_personality">Das características escolhidas acima, quais são as 3 mais importantes? *</Label>
                <Input
                  id="top_3_personality"
                  placeholder="Ex: Inovadora, Moderna, Profissional"
                  {...register('top_3_personality', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="unwanted_personality">Sobre personalidade: como você NÃO deseja que sua marca seja percebida? *</Label>
                <Textarea
                  id="unwanted_personality"
                  rows={3}
                  placeholder="Ex: Ultrapassada, barata, confusa..."
                  {...register('unwanted_personality', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="visual_appeal">O que mais te encanta em uma identidade visual bem-feita? *</Label>
                <Textarea
                  id="visual_appeal"
                  rows={3}
                  placeholder="Compartilhe o que te inspira..."
                  {...register('visual_appeal', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="logo_preference">Você tem preferência quanto ao tipo de logo?</Label>
                <Input
                  id="logo_preference"
                  placeholder="Ex: Somente texto, com símbolo, abstrato, minimalista..."
                  {...register('logo_preference')}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="color_restrictions">Há alguma cor que você NÃO gostaria que fosse utilizada?</Label>
                <Input
                  id="color_restrictions"
                  placeholder="Ex: Rosa, marrom..."
                  {...register('color_restrictions')}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="project_restrictions">Existe algo que você NÃO gostaria de ver no projeto?</Label>
                <Textarea
                  id="project_restrictions"
                  rows={3}
                  placeholder="Descreva elementos que deseja evitar..."
                  {...register('project_restrictions')}
                />
              </div>

              <div className="space-y-3">
                <Label>Em quais materiais ou canais a identidade será mais utilizada? *</Label>
                <div className="grid grid-cols-2 gap-3">
                  {usageMaterialsOptions.map((option) => {
                    const isChecked = usageMaterials.includes(option);
                    return (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox
                          id={`usage-${option}`}
                          checked={isChecked}
                          onCheckedChange={(checked) => {
                            const newValue = checked === true
                              ? [...usageMaterials, option]
                              : usageMaterials.filter(u => u !== option);
                            setValue('usage_materials', newValue, { shouldValidate: true });
                          }}
                        />
                        <Label htmlFor={`usage-${option}`} className="font-normal cursor-pointer">{option}</Label>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: Personalidade & Referências */}
          {currentStep === 6 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <Label htmlFor="brand_as_person">Se sua marca fosse uma pessoa, como ela seria? *</Label>
                <Textarea
                  id="brand_as_person"
                  rows={6}
                  placeholder="Descreva: gênero, idade, personalidade, rotina, hobbies, dores, desejos, círculos sociais, etc..."
                  {...register('brand_as_person', { required: 'Este campo é obrigatório' })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="brand_references">Você possui marcas ou referências que admira?</Label>
                <Textarea
                  id="brand_references"
                  rows={4}
                  placeholder="Nome da marca, empresa ou link de referência..."
                  {...register('brand_references')}
                />
              </div>
            </div>
          )}

          {/* STEP 7: Confirmação */}
          {currentStep === 7 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 space-y-4">
                <h3 className="text-lg font-semibold text-white">Revisão Final</h3>
                <p className="text-sm text-white/60">
                  Antes de enviar, revise todas as informações fornecidas. Você pode voltar às etapas anteriores usando o botão "Voltar".
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Controller
                    name="deadline_acknowledgment"
                    control={control}
                    rules={{ required: 'Você precisa confirmar para continuar' }}
                    render={({ field }) => (
                      <Checkbox
                        id="deadline_acknowledgment"
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    )}
                  />
                  <Label htmlFor="deadline_acknowledgment" className="font-normal cursor-pointer leading-relaxed">
                    Estou ciente de que o prazo do projeto começa a contar a partir do envio completo deste briefing. *
                  </Label>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 pt-6 border-t border-white/10">
            {currentStep > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                className="flex-1"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
            )}

            {currentStep < STEPS.length ? (
              <Button
                type="button"
                onClick={handleNext}
                className="flex-1"
              >
                Próximo
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1"
              >
                {isSubmitting ? (
                  'Enviando...'
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Enviar Briefing
                  </>
                )}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}