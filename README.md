# ClaudeForm — MVP de Formulário Interativo

Formulário multi-step altamente interativo para captura e qualificação de leads.
Stack: **React + Vite + Tailwind CSS v4**

---

## Estrutura do Projeto

```
claudeform-app/
├── src/
│   ├── components/
│   │   ├── FormCard.jsx        # Container visual do formulário
│   │   ├── FormStep.jsx        # Renderiza o step atual
│   │   ├── Navigation.jsx      # Botões Próximo / Voltar
│   │   ├── ProgressBar.jsx     # Barra de progresso animada
│   │   ├── RadioField.jsx      # Campo de múltipla escolha
│   │   ├── SelectField.jsx     # Campo select
│   │   ├── SuccessScreen.jsx   # Tela de sucesso final
│   │   └── TextField.jsx       # Campos text / email / telefone
│   ├── config/
│   │   └── formConfig.js       # ⚙️ Configuração total do formulário via JSON
│   ├── hooks/
│   │   ├── useForm.js          # Lógica do formulário + lógica condicional
│   │   ├── useLocalStorage.js  # Persistência de progresso
│   │   └── useUTM.js           # Captura de UTMs da URL
│   ├── pages/
│   │   └── FormPage.jsx        # Página principal do formulário
│   └── utils/
│       ├── validation.js       # Validações + máscara de telefone
│       └── webhook.js          # Envio para webhook externo
```

---

## Como Rodar Localmente

### Pré-requisitos
- Node.js 18+
- npm 9+

### Passo a passo

```bash
# 1. Entrar na pasta do projeto
cd claudeform-app

# 2. Instalar dependências
npm install

# 3. Iniciar servidor de desenvolvimento
npm run dev
```

Acesse em: **http://localhost:5173**

---

## Configurar o Formulário

Edite o arquivo `src/config/formConfig.js`.

### Configurações principais

```js
export const formConfig = {
  webhookUrl: 'https://seu-webhook.com/endpoint',  // URL do webhook
  brand: {
    name: 'Minha Empresa',
    logo: null,  // ou URL da imagem
    accentColor: '#6366f1',
    welcomeTitle: 'Título de boas-vindas',
    welcomeSubtitle: 'Subtítulo opcional',
  },
  steps: [ ... ]
}
```

### Tipos de campos disponíveis

| Tipo      | Descrição                           |
|-----------|-------------------------------------|
| `radio`   | Múltipla escolha (botões visuais)   |
| `text`    | Campo de texto livre                |
| `email`   | Campo de e-mail com validação       |
| `phone`   | Campo de telefone com máscara BR    |
| `select`  | Dropdown select                     |
| `success` | Tela final de agradecimento         |

### Lógica Condicional

```js
{
  id: 'servico',
  type: 'radio',
  title: 'Qual serviço você procura?',
  options: [...],
  nextStep: {
    'trafego': 'orcamento_trafego',  // se escolher tráfego → vai para orcamento_trafego
    'site': 'porte',                  // se escolher site → vai para porte
    'default': 'porte',               // fallback
  }
}
```

Para avançar sempre para a próxima pergunta na sequência:
```js
nextStep: 'id-do-proximo-step'  // sempre vai para esse step
// ou omitir nextStep para ir para o próximo na lista
```

---

## Captura de UTMs

Passe UTMs na URL e elas serão capturadas automaticamente:

```
https://seu-site.com?utm_source=google&utm_medium=cpc&utm_campaign=verao
```

---

## Estrutura do Payload Enviado ao Webhook

```json
{
  "timestamp": "2024-01-15T14:30:00.000Z",
  "answers": {
    "servico": "site",
    "porte": "pequena",
    "objetivo": "leads",
    "prazo": "30dias",
    "nome": "João Silva",
    "email": "joao@empresa.com",
    "telefone": "(11) 99999-9999"
  },
  "utms": {
    "utm_source": "google",
    "utm_medium": "cpc",
    "utm_campaign": "verao"
  },
  "metadata": {
    "userAgent": "Mozilla/5.0...",
    "referrer": "https://google.com",
    "url": "https://seu-site.com?utm_source=google"
  }
}
```

---

## Deploy na Vercel

### Opção 1: Via CLI

```bash
# Instalar Vercel CLI
npm install -g vercel

# Build e deploy
cd claudeform-app
vercel --prod
```

### Opção 2: Via GitHub (recomendado)

1. Faça push do projeto para o GitHub
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. Configure:
   - **Root Directory:** `claudeform-app`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Clique em **Deploy**

---

## Funcionalidades

- **Multi-step** — uma pergunta por tela
- **Animações suaves** — transições com spring physics
- **Lógica condicional** — próximo step baseado na resposta
- **Auto-avançar** — campos radio avançam automaticamente ao clicar
- **Validação** — email, telefone, campos obrigatórios
- **Máscara de telefone** — formato (99) 99999-9999
- **Barra de progresso** — animada com percentual real
- **LocalStorage** — não perde progresso ao recarregar
- **Captura de UTMs** — utm_source, utm_medium, utm_campaign, utm_content, utm_term
- **Webhook** — envio completo no submit final
- **Loading state** — spinner durante envio
- **Tela de sucesso** — animada com resumo das respostas
- **Mobile-first** — otimizado para dispositivos móveis
