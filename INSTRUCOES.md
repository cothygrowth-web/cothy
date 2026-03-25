# 📋 Sistema de Briefing - Cothy

## 🔐 Acesso para Administração

### Para VOCÊ (Administrador):
1. **URL:** `seudomain.com/responses`
2. **Senha:** `cothy2026`

Esta área permite que você:
- Visualize todos os briefings enviados pelos clientes
- Veja as respostas organizadas por seções
- Acompanhe a data e hora de cada envio

**Como mudar a senha:**
- Edite o arquivo `/src/app/pages/Responses.tsx`
- Procure a linha: `const ADMIN_PASSWORD = 'cothy2026';`
- Altere para sua senha preferida

---

## 👤 Acesso para Clientes

### Para seus CLIENTES:
1. **URL:** `seudomain.com/` (página principal)
2. **Sem senha** - acesso livre

Esta página contém:
- Formulário completo de briefing
- 7 etapas organizadas
- 35 perguntas estratégicas
- Design minimalista preto e branco com logo "Cothy"

---

## 🎨 Personalização

### Alterar o Nome da Marca:
No arquivo `/src/app/pages/Home.tsx`, procure por:
```tsx
<h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Unbounded, sans-serif' }}>
  Cothy
</h1>
```

### Alterar a Fonte:
A fonte atual é **Unbounded** do Google Fonts.
Para mudar, edite `/src/styles/fonts.css`

---

## 💾 Banco de Dados (Supabase)

### Primeira Configuração:
1. Acesse qualquer página do sistema
2. Será solicitado que você configure o Supabase
3. Insira:
   - **Supabase URL:** sua URL do projeto
   - **Supabase Anon Key:** sua chave pública

### Estrutura da Tabela:
A tabela `briefing_responses` será criada automaticamente com todos os campos necessários.

---

## 📱 Como Compartilhar

### Com seus clientes:
- Envie apenas o link raiz: `seudomain.com/`
- Eles preencherão o formulário diretamente
- Não precisam de login ou senha

### Para você:
- Use: `seudomain.com/responses`
- Faça login com a senha
- Visualize todas as respostas

---

## ⚙️ Funcionalidades

✅ Formulário multi-step com validação  
✅ Progresso visual  
✅ Salvamento automático no Supabase  
✅ Área administrativa protegida por senha  
✅ Design dark mode preto e branco  
✅ Totalmente responsivo  
✅ Fonte Unbounded personalizada  

---

## 🚀 Deploy

Faça o deploy em:
- **Vercel** (recomendado)
- **Netlify**
- Qualquer plataforma que suporte React

Não esqueça de configurar suas variáveis de ambiente do Supabase!

---

**Dúvidas?** Entre em contato com o desenvolvedor.
