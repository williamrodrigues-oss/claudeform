/**
 * Form configuration — edit this file to customize your form.
 *
 * Supported field types:
 *  - "radio"    : Multiple choice buttons (single select)
 *  - "text"     : Free text input
 *  - "email"    : Email input with validation
 *  - "phone"    : Phone input with BR mask (99) 99999-9999
 *  - "select"   : Dropdown select
 *  - "success"  : Final thank-you screen (no input)
 *
 * Conditional logic — "nextStep":
 *  - string         : always go to step with that id
 *  - object map     : { "option value": "target step id", ... }
 *  - omit / null    : auto advance to next step in array
 */
export const formConfig = {
  // Webhook endpoint — replace with your actual URL
  webhookUrl: 'https://webhook.site/your-unique-id',

  // Brand customization
  brand: {
    name: 'ClaudeForm',
    logo: null, // URL to logo image or null
    accentColor: '#6366f1', // Indigo-500
    welcomeTitle: 'Vamos encontrar a melhor solução para você',
    welcomeSubtitle: 'Responda algumas perguntas rápidas e receba uma proposta personalizada.',
  },

  // Steps definition
  steps: [
    {
      id: 'servico',
      type: 'radio',
      title: 'Qual serviço você está procurando?',
      subtitle: 'Selecione a opção que melhor descreve sua necessidade.',
      required: true,
      options: [
        { label: 'Site Institucional', value: 'site', icon: '🌐' },
        { label: 'Landing Page', value: 'landing', icon: '🚀' },
        { label: 'Tráfego Pago', value: 'trafego', icon: '📈' },
        { label: 'Automação', value: 'automacao', icon: '⚡' },
      ],
      nextStep: {
        site: 'porte',
        landing: 'porte',
        trafego: 'orcamento_trafego',
        automacao: 'porte',
      },
    },
    {
      id: 'porte',
      type: 'radio',
      title: 'Qual o porte da sua empresa?',
      subtitle: 'Isso nos ajuda a calibrar a proposta ideal.',
      required: true,
      options: [
        { label: 'Autônomo / Freelancer', value: 'autonomo', icon: '👤' },
        { label: 'Pequena empresa', value: 'pequena', icon: '🏠' },
        { label: 'Média empresa', value: 'media', icon: '🏢' },
        { label: 'Grande empresa', value: 'grande', icon: '🏭' },
      ],
      nextStep: 'objetivo',
    },
    {
      id: 'orcamento_trafego',
      type: 'radio',
      title: 'Qual é o seu orçamento mensal para tráfego pago?',
      subtitle: 'Selecione a faixa que melhor se encaixa no seu planejamento.',
      required: true,
      options: [
        { label: 'Até R$ 1.000', value: 'ate_1k', icon: '💰' },
        { label: 'R$ 1.000 – R$ 5.000', value: '1k_5k', icon: '💰' },
        { label: 'R$ 5.000 – R$ 20.000', value: '5k_20k', icon: '💎' },
        { label: 'Acima de R$ 20.000', value: 'acima_20k', icon: '🏆' },
      ],
      nextStep: 'objetivo',
    },
    {
      id: 'objetivo',
      type: 'radio',
      title: 'Qual é seu principal objetivo?',
      required: true,
      options: [
        { label: 'Gerar mais leads', value: 'leads', icon: '🎯' },
        { label: 'Aumentar vendas', value: 'vendas', icon: '💼' },
        { label: 'Fortalecer a marca', value: 'marca', icon: '⭐' },
        { label: 'Automatizar processos', value: 'automacao', icon: '🤖' },
      ],
      nextStep: 'prazo',
    },
    {
      id: 'prazo',
      type: 'radio',
      title: 'Qual é o seu prazo ideal para início?',
      required: true,
      options: [
        { label: 'O mais rápido possível', value: 'urgente', icon: '⚡' },
        { label: 'Dentro de 30 dias', value: '30dias', icon: '📅' },
        { label: 'Dentro de 60 dias', value: '60dias', icon: '📆' },
        { label: 'Sem pressa', value: 'sempressa', icon: '😌' },
      ],
      nextStep: 'nome',
    },
    {
      id: 'nome',
      type: 'text',
      title: 'Qual é o seu nome?',
      subtitle: 'Vamos personalizar a proposta para você.',
      placeholder: 'Digite seu nome completo',
      required: true,
      nextStep: 'email',
    },
    {
      id: 'email',
      type: 'email',
      title: 'Qual é o seu melhor e-mail?',
      subtitle: 'Enviaremos a proposta personalizada para este endereço.',
      placeholder: 'seu@email.com',
      required: true,
      nextStep: 'telefone',
    },
    {
      id: 'telefone',
      type: 'phone',
      title: 'E o seu WhatsApp?',
      subtitle: 'Para entrarmos em contato rapidamente com você.',
      placeholder: '(11) 99999-9999',
      required: true,
      nextStep: 'success',
    },
    {
      id: 'success',
      type: 'success',
      title: 'Perfeito! Recebemos suas informações.',
      subtitle: 'Nossa equipe vai analisar tudo e entrar em contato com você em até 24h com uma proposta personalizada.',
      cta: null,
    },
  ],
}
