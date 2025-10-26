import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaCode, FaDesktop, FaGithub, FaUser, FaTachometerAlt, FaCogs } from 'react-icons/fa'
import { SiJavascript, SiPython, SiReact, SiNodedotjs } from 'react-icons/si'
import ScrollReveal from './ScrollReveal'
import Skills from './Skills'
import Projects from './Projects'
import Contact from './Contact'

const About = () => {
  const [activeSection, setActiveSection] = useState('about')
  const [selectedService, setSelectedService] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const toggleSection = (sectionId) => {
    setActiveSection(sectionId)
  }

  const openServiceModal = (service) => {
    setSelectedService(service)
    setIsModalOpen(true)
  }

  const closeServiceModal = () => {
    setSelectedService(null)
    setIsModalOpen(false)
  }

  // Função global para ativar abas da navbar
  useEffect(() => {
    window.activateTab = (tabId) => {
      console.log('Ativando aba:', tabId)
      setActiveSection(tabId)
    }

    return () => {
      delete window.activateTab
    }
  }, [])

  // Garantir que sempre haja uma aba ativa
  useEffect(() => {
    if (!activeSection) {
      setActiveSection('about')
    }
  }, [activeSection])

  const services = [
    {
      title: 'Desenvolvimento Web',
      description: 'Aplicações web modernas e escaláveis',
      detailedDescription: 'Desenvolvimento de aplicações web completas com React, Node.js e TypeScript. Desde landing pages responsivas até sistemas complexos com autenticação, APIs RESTful, integrações de pagamento e dashboards administrativos.',
      technologies: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
      differentials: [
        'Código limpo e documentado',
        'Performance otimizada',
        'SEO e acessibilidade',
        'Testes automatizados'
      ],
      badge: 'Popular',
      estimatedTime: '4-6 semanas',
      priceRange: 'A partir de R$ 8.000',
      deliverables: [
        'Código-fonte completo',
        'Documentação técnica',
        'Manual do usuário',
        'Deploy em produção'
      ],
      relatedProjects: [
        { id: 'agroflow', thumbnail: '/projects/agroflow.jpg', title: 'AgroFlow' },
        { id: 'foeger', thumbnail: '/projects/foeger.jpg', title: 'Foeger' }
      ],
      availability: {
        status: 'available',
        nextSlot: '1 semana',
        slotsRemaining: 3
      },
      timeline: [
        { phase: 'Planejamento', duration: '1 semana', tasks: ['Análise de requisitos', 'Arquitetura técnica', 'Cronograma'] },
        { phase: 'Desenvolvimento', duration: '3 semanas', tasks: ['Frontend', 'Backend', 'Integrações'] },
        { phase: 'Testes', duration: '1 semana', tasks: ['Testes unitários', 'Testes de integração', 'QA'] },
        { phase: 'Deploy', duration: '3 dias', tasks: ['Configuração servidor', 'Deploy', 'Monitoramento'] }
      ],
      packages: [
        {
          name: 'Básico',
          price: 'R$ 8.000',
          features: ['Landing page responsiva', 'SEO básico', '30 dias suporte'],
          deliveryTime: '4 semanas',
          support: '30 dias'
        },
        {
          name: 'Profissional',
          price: 'R$ 15.000',
          features: ['Sistema completo', 'Painel administrativo', 'Integrações', '60 dias suporte'],
          deliveryTime: '6 semanas',
          support: '60 dias',
          popular: true
        },
        {
          name: 'Enterprise',
          price: 'R$ 25.000',
          features: ['Sistema complexo', 'Múltiplos módulos', 'APIs avançadas', '90 dias suporte'],
          deliveryTime: '8 semanas',
          support: '90 dias'
        }
      ],
      guarantees: [
        { icon: '✓', text: '30 dias de garantia' },
        { icon: '✓', text: 'Revisões ilimitadas' },
        { icon: '✓', text: 'Código-fonte incluído' },
        { icon: '✓', text: 'Suporte pós-entrega' }
      ],
      metrics: {
        projectsCompleted: 15,
        satisfaction: 98,
        avgDeliveryTime: '5 semanas',
        onTimeDelivery: 100
      },
      addons: [
        { name: 'SEO Avançado', price: '+R$ 2.000', description: 'Otimização completa para motores de busca' },
        { name: 'Integração CRM', price: '+R$ 1.500', description: 'Conecte com seu sistema de gestão' },
        { name: 'Analytics Avançado', price: '+R$ 1.000', description: 'Relatórios detalhados de uso' }
      ],
      faq: [
        { question: 'Quanto tempo leva?', answer: 'Entre 4 a 6 semanas, dependendo da complexidade do projeto.' },
        { question: 'Qual o investimento?', answer: 'A partir de R$ 8.000 para projetos básicos.' },
        { question: 'Preciso ter conhecimento técnico?', answer: 'Não, cuidamos de todo o processo técnico.' },
        { question: 'Como é o suporte pós-entrega?', answer: 'Oferecemos suporte completo por 30 a 90 dias.' }
      ],
      testimonials: [
        {
          name: 'Maria Silva',
          company: 'TechCorp',
          text: 'Excelente trabalho! Entregaram no prazo e superaram nossas expectativas.',
          rating: 5,
          photo: '/testimonials/maria.jpg'
        }
      ],
      videoUrl: 'https://youtube.com/watch?v=example',
      videoThumbnail: '/thumbnails/web-dev-video.jpg',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
        </svg>
      )
    },
    {
      title: 'Aplicativos Mobile',
      description: 'Apps nativos para iOS e Android',
      detailedDescription: 'Desenvolvimento de aplicativos mobile cross-platform com React Native e Expo. Aplicações nativas com performance otimizada, integração com APIs, notificações push, e publicação nas stores.',
      technologies: ['React Native', 'Expo Go', 'TypeScript', 'Firebase', 'Redux'],
      differentials: [
        'Desenvolvimento cross-platform',
        'Performance nativa',
        'Integração com APIs',
        'Publicação nas stores'
      ],
      badge: null,
      estimatedTime: '6-8 semanas',
      priceRange: 'A partir de R$ 12.000',
      availability: {
        status: 'limited',
        nextSlot: '2 semanas',
        slotsRemaining: 1
      },
      packages: [
        {
          name: 'Básico',
          price: 'R$ 12.000',
          features: ['App simples', '2 plataformas', '30 dias suporte'],
          deliveryTime: '6 semanas',
          support: '30 dias'
        },
        {
          name: 'Profissional',
          price: 'R$ 20.000',
          features: ['App completo', 'Integrações', 'Push notifications', '60 dias suporte'],
          deliveryTime: '8 semanas',
          support: '60 dias',
          popular: true
        },
        {
          name: 'Enterprise',
          price: 'R$ 35.000',
          features: ['App complexo', 'Múltiplas integrações', 'Analytics', '90 dias suporte'],
          deliveryTime: '10 semanas',
          support: '90 dias'
        }
      ],
      guarantees: [
        { icon: '✓', text: '30 dias de garantia' },
        { icon: '✓', text: 'Código-fonte incluído' },
        { icon: '✓', text: 'Publicação nas stores' },
        { icon: '✓', text: 'Suporte pós-entrega' }
      ],
      metrics: {
        projectsCompleted: 8,
        satisfaction: 95,
        avgDeliveryTime: '7 semanas',
        onTimeDelivery: 100
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: 'Automação',
      description: 'Soluções para otimizar processos e workflows',
      detailedDescription: 'Automação de processos empresariais com Python, integração de sistemas, web scraping, bots inteligentes e workflows automatizados para aumentar a produtividade e reduzir erros manuais.',
      technologies: ['Python', 'Selenium', 'Beautiful Soup', 'APIs', 'Cron Jobs'],
      differentials: [
        'Redução de tarefas manuais',
        'Integração entre sistemas',
        'Web scraping inteligente',
        'Workflows automatizados'
      ],
      badge: 'Novo',
      estimatedTime: '3-5 semanas',
      priceRange: 'A partir de R$ 6.000',
      availability: {
        status: 'available',
        nextSlot: '1 semana',
        slotsRemaining: 2
      },
      packages: [
        {
          name: 'Básico',
          price: 'R$ 6.000',
          features: ['Automação simples', '1 processo', '30 dias suporte'],
          deliveryTime: '3 semanas',
          support: '30 dias'
        },
        {
          name: 'Profissional',
          price: 'R$ 10.000',
          features: ['Automação avançada', '3 processos', 'Integrações', '60 dias suporte'],
          deliveryTime: '5 semanas',
          support: '60 dias',
          popular: true
        },
        {
          name: 'Enterprise',
          price: 'R$ 18.000',
          features: ['Automação completa', 'Processos ilimitados', 'Dashboard', '90 dias suporte'],
          deliveryTime: '7 semanas',
          support: '90 dias'
        }
      ],
      guarantees: [
        { icon: '✓', text: '30 dias de garantia' },
        { icon: '✓', text: 'Código-fonte incluído' },
        { icon: '✓', text: 'Documentação completa' },
        { icon: '✓', text: 'Suporte pós-entrega' }
      ],
      metrics: {
        projectsCompleted: 12,
        satisfaction: 100,
        avgDeliveryTime: '4 semanas',
        onTimeDelivery: 100
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      title: 'E-commerce',
      description: 'Lojas virtuais completas e funcionais',
      detailedDescription: 'Desenvolvimento de lojas virtuais completas com carrinho de compras, integração de pagamento, gestão de estoque, painel administrativo e otimização para conversão e SEO.',
      technologies: ['React', 'Node.js', 'Stripe', 'PostgreSQL', 'WooCommerce'],
      differentials: [
        'Integração de pagamento',
        'Gestão de estoque',
        'Painel administrativo',
        'Otimização para conversão'
      ],
      badge: null,
      estimatedTime: '8-12 semanas',
      priceRange: 'A partir de R$ 15.000',
      availability: {
        status: 'available',
        nextSlot: '1 semana',
        slotsRemaining: 2
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      )
    },
    {
      title: 'APIs & Backend',
      description: 'Sistemas robustos e escaláveis',
      detailedDescription: 'Desenvolvimento de APIs RESTful e GraphQL, sistemas backend escaláveis, autenticação JWT, integração com bancos de dados, microserviços e arquitetura de alta performance.',
      technologies: ['Node.js', 'Express', 'GraphQL', 'JWT', 'Docker'],
      differentials: [
        'APIs RESTful e GraphQL',
        'Autenticação segura',
        'Arquitetura escalável',
        'Microserviços'
      ],
      badge: null,
      estimatedTime: '4-6 semanas',
      priceRange: 'A partir de R$ 10.000',
      availability: {
        status: 'limited',
        nextSlot: '3 semanas',
        slotsRemaining: 1
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      )
    },
    {
      title: 'Soluções Personalizadas',
      description: 'Desenvolvimento de sistemas sob medida para necessidades específicas',
      detailedDescription: 'Desenvolvimento de sistemas customizados para necessidades específicas do seu negócio. Análise de requisitos, arquitetura personalizada, desenvolvimento ágil e suporte contínuo.',
      technologies: ['React', 'Node.js', 'Python', 'PostgreSQL', 'AWS'],
      differentials: [
        'Análise de requisitos',
        'Arquitetura personalizada',
        'Desenvolvimento ágil',
        'Suporte contínuo'
      ],
      badge: null,
      estimatedTime: '6-10 semanas',
      priceRange: 'A partir de R$ 20.000',
      availability: {
        status: 'available',
        nextSlot: '2 semanas',
        slotsRemaining: 1
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      title: 'Consultoria em Transformação Digital',
      description: 'Migração de processos manuais para digitais',
      detailedDescription: 'Ajudamos empresas a modernizar seus processos através da implementação de soluções digitais. Análise completa de workflows, identificação de gargalos e implementação de automações que aumentam a produtividade e reduzem custos operacionais.',
      technologies: ['BPM', 'Workflow Automation', 'Process Mining', 'RPA', 'Power Automate'],
      differentials: [
        'Análise completa de processos',
        'Roadmap personalizado',
        'Implementação gradual',
        'ROI mensurável'
      ],
      badge: null,
      estimatedTime: '2-4 semanas',
      priceRange: 'A partir de R$ 5.000',
      availability: {
        status: 'available',
        nextSlot: '1 semana',
        slotsRemaining: 3
      },
      packages: [
        {
          name: 'Básico',
          price: 'R$ 5.000',
          features: ['Análise de 1 processo', 'Relatório detalhado', '30 dias suporte'],
          deliveryTime: '2 semanas',
          support: '30 dias'
        },
        {
          name: 'Profissional',
          price: 'R$ 12.000',
          features: ['Análise completa', 'Roadmap de 6 meses', 'Implementação', '60 dias suporte'],
          deliveryTime: '4 semanas',
          support: '60 dias',
          popular: true
        },
        {
          name: 'Enterprise',
          price: 'R$ 25.000',
          features: ['Transformação completa', 'Roadmap de 1 ano', 'Acompanhamento', '90 dias suporte'],
          deliveryTime: '6 semanas',
          support: '90 dias'
        }
      ],
      guarantees: [
        { icon: '✓', text: '30 dias de garantia' },
        { icon: '✓', text: 'Relatório detalhado' },
        { icon: '✓', text: 'Acompanhamento pós-entrega' },
        { icon: '✓', text: 'Suporte contínuo' }
      ],
      metrics: {
        projectsCompleted: 6,
        satisfaction: 100,
        avgDeliveryTime: '3 semanas',
        onTimeDelivery: 100
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      title: 'Integração de Sistemas',
      description: 'Conectar diferentes plataformas e sistemas',
      detailedDescription: 'Desenvolvemos integrações robustas entre diferentes sistemas, APIs e plataformas. Sincronização de dados em tempo real, automação de workflows e criação de pontes entre sistemas legados e modernos para otimizar a operação da sua empresa.',
      technologies: ['REST APIs', 'GraphQL', 'Webhooks', 'Zapier', 'Integromat'],
      differentials: [
        'Integração sem código',
        'Sincronização em tempo real',
        'Documentação completa',
        'Monitoramento contínuo'
      ],
      badge: null,
      estimatedTime: '3-5 semanas',
      priceRange: 'A partir de R$ 7.000',
      availability: {
        status: 'available',
        nextSlot: '1 semana',
        slotsRemaining: 2
      },
      packages: [
        {
          name: 'Básico',
          price: 'R$ 7.000',
          features: ['1 integração simples', 'Documentação', '30 dias suporte'],
          deliveryTime: '3 semanas',
          support: '30 dias'
        },
        {
          name: 'Profissional',
          price: 'R$ 15.000',
          features: ['3 integrações', 'Monitoramento', '60 dias suporte'],
          deliveryTime: '5 semanas',
          support: '60 dias',
          popular: true
        },
        {
          name: 'Enterprise',
          price: 'R$ 30.000',
          features: ['Integrações ilimitadas', 'Dashboard', '90 dias suporte'],
          deliveryTime: '8 semanas',
          support: '90 dias'
        }
      ],
      guarantees: [
        { icon: '✓', text: '30 dias de garantia' },
        { icon: '✓', text: 'Código-fonte incluído' },
        { icon: '✓', text: 'Documentação técnica' },
        { icon: '✓', text: 'Suporte pós-entrega' }
      ],
      metrics: {
        projectsCompleted: 10,
        satisfaction: 98,
        avgDeliveryTime: '4 semanas',
        onTimeDelivery: 100
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
      )
    },
    {
      title: 'Dashboards e Business Intelligence',
      description: 'Painéis de controle e relatórios visuais',
      detailedDescription: 'Criamos dashboards interativos e sistemas de Business Intelligence que transformam dados brutos em insights acionáveis. Visualizações dinâmicas, relatórios automáticos e KPIs em tempo real para apoiar a tomada de decisões estratégicas.',
      technologies: ['Power BI', 'Tableau', 'D3.js', 'Chart.js', 'Metabase'],
      differentials: [
        'Visualizações interativas',
        'Relatórios automáticos',
        'KPIs em tempo real',
        'Interface intuitiva'
      ],
      badge: null,
      estimatedTime: '4-6 semanas',
      priceRange: 'A partir de R$ 9.000',
      availability: {
        status: 'limited',
        nextSlot: '2 semanas',
        slotsRemaining: 1
      },
      packages: [
        {
          name: 'Básico',
          price: 'R$ 9.000',
          features: ['Dashboard simples', '5 visualizações', '30 dias suporte'],
          deliveryTime: '4 semanas',
          support: '30 dias'
        },
        {
          name: 'Profissional',
          price: 'R$ 18.000',
          features: ['Dashboard completo', '15 visualizações', 'Relatórios automáticos', '60 dias suporte'],
          deliveryTime: '6 semanas',
          support: '60 dias',
          popular: true
        },
        {
          name: 'Enterprise',
          price: 'R$ 35.000',
          features: ['Múltiplos dashboards', 'Visualizações ilimitadas', 'IA para insights', '90 dias suporte'],
          deliveryTime: '8 semanas',
          support: '90 dias'
        }
      ],
      guarantees: [
        { icon: '✓', text: '30 dias de garantia' },
        { icon: '✓', text: 'Treinamento incluído' },
        { icon: '✓', text: 'Atualizações gratuitas' },
        { icon: '✓', text: 'Suporte contínuo' }
      ],
      metrics: {
        projectsCompleted: 7,
        satisfaction: 100,
        avgDeliveryTime: '5 semanas',
        onTimeDelivery: 100
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      title: 'Chatbots e Assistência Virtual',
      description: 'Bots inteligentes para atendimento ao cliente',
      detailedDescription: 'Desenvolvemos chatbots avançados com inteligência artificial para automatizar o atendimento ao cliente. Soluções que entendem contexto, aprendem com interações e fornecem respostas precisas, reduzindo custos e melhorando a experiência do usuário.',
      technologies: ['Dialogflow', 'IBM Watson', 'NLP', 'Machine Learning', 'OpenAI'],
      differentials: [
        'IA conversacional',
        'Integração com CRM',
        'Análise de sentimentos',
        'Aprendizado contínuo'
      ],
      badge: null,
      estimatedTime: '5-7 semanas',
      priceRange: 'A partir de R$ 11.000',
      availability: {
        status: 'available',
        nextSlot: '1 semana',
        slotsRemaining: 2
      },
      packages: [
        {
          name: 'Básico',
          price: 'R$ 11.000',
          features: ['Chatbot simples', '10 intenções', '30 dias suporte'],
          deliveryTime: '5 semanas',
          support: '30 dias'
        },
        {
          name: 'Profissional',
          price: 'R$ 22.000',
          features: ['Chatbot avançado', '50 intenções', 'Integração CRM', '60 dias suporte'],
          deliveryTime: '7 semanas',
          support: '60 dias',
          popular: true
        },
        {
          name: 'Enterprise',
          price: 'R$ 45.000',
          features: ['IA avançada', 'Intenções ilimitadas', 'Analytics', '90 dias suporte'],
          deliveryTime: '10 semanas',
          support: '90 dias'
        }
      ],
      guarantees: [
        { icon: '✓', text: '30 dias de garantia' },
        { icon: '✓', text: 'Treinamento da IA' },
        { icon: '✓', text: 'Integração completa' },
        { icon: '✓', text: 'Suporte contínuo' }
      ],
      metrics: {
        projectsCompleted: 5,
        satisfaction: 100,
        avgDeliveryTime: '6 semanas',
        onTimeDelivery: 100
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      )
    },
    {
      title: 'Blockchain e Web3',
      description: 'Desenvolvimento de aplicações descentralizadas',
      detailedDescription: 'Criamos soluções blockchain e Web3 que revolucionam a forma como as empresas interagem com seus usuários. Smart contracts, tokens personalizados, NFTs, DeFi e aplicações descentralizadas que oferecem transparência, segurança e inovação.',
      technologies: ['Ethereum', 'Solidity', 'Web3.js', 'IPFS', 'Smart Contracts'],
      differentials: [
        'Arquitetura descentralizada',
        'Tokens personalizados',
        'Smart contracts seguros',
        'Integração Web3'
      ],
      badge: null,
      estimatedTime: '8-12 semanas',
      priceRange: 'A partir de R$ 25.000',
      availability: {
        status: 'limited',
        nextSlot: '4 semanas',
        slotsRemaining: 1
      },
      packages: [
        {
          name: 'Básico',
          price: 'R$ 25.000',
          features: ['Smart contract simples', 'Token básico', '30 dias suporte'],
          deliveryTime: '8 semanas',
          support: '30 dias'
        },
        {
          name: 'Profissional',
          price: 'R$ 50.000',
          features: ['DApp completa', 'Token avançado', 'Integração frontend', '60 dias suporte'],
          deliveryTime: '10 semanas',
          support: '60 dias',
          popular: true
        },
        {
          name: 'Enterprise',
          price: 'R$ 100.000',
          features: ['Ecosystem completo', 'Múltiplos tokens', 'DeFi protocol', '90 dias suporte'],
          deliveryTime: '12 semanas',
          support: '90 dias'
        }
      ],
      guarantees: [
        { icon: '✓', text: '30 dias de garantia' },
        { icon: '✓', text: 'Auditoria de segurança' },
        { icon: '✓', text: 'Código-fonte incluído' },
        { icon: '✓', text: 'Suporte pós-entrega' }
      ],
      metrics: {
        projectsCompleted: 3,
        satisfaction: 100,
        avgDeliveryTime: '10 semanas',
        onTimeDelivery: 100
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
      )
    },
    {
      title: 'IoT e Sistemas Embarcados',
      description: 'Conectar dispositivos físicos à internet',
      detailedDescription: 'Desenvolvemos soluções IoT completas que conectam dispositivos físicos à internet. Sistemas embarcados, sensores inteligentes, monitoramento remoto e automação que transformam objetos comuns em dispositivos conectados e inteligentes.',
      technologies: ['Arduino', 'Raspberry Pi', 'MQTT', 'LoRaWAN', 'Edge Computing'],
      differentials: [
        'Hardware + Software',
        'Monitoramento remoto',
        'Automação inteligente',
        'Edge computing'
      ],
      badge: null,
      estimatedTime: '6-10 semanas',
      priceRange: 'A partir de R$ 15.000',
      availability: {
        status: 'available',
        nextSlot: '2 semanas',
        slotsRemaining: 2
      },
      packages: [
        {
          name: 'Básico',
          price: 'R$ 15.000',
          features: ['1 dispositivo IoT', 'Dashboard simples', '30 dias suporte'],
          deliveryTime: '6 semanas',
          support: '30 dias'
        },
        {
          name: 'Profissional',
          price: 'R$ 30.000',
          features: ['Sistema IoT completo', 'Múltiplos sensores', 'Analytics', '60 dias suporte'],
          deliveryTime: '8 semanas',
          support: '60 dias',
          popular: true
        },
        {
          name: 'Enterprise',
          price: 'R$ 60.000',
          features: ['Ecosystem IoT', 'IA integrada', 'Escalabilidade', '90 dias suporte'],
          deliveryTime: '10 semanas',
          support: '90 dias'
        }
      ],
      guarantees: [
        { icon: '✓', text: '30 dias de garantia' },
        { icon: '✓', text: 'Hardware incluído' },
        { icon: '✓', text: 'Documentação técnica' },
        { icon: '✓', text: 'Suporte contínuo' }
      ],
      metrics: {
        projectsCompleted: 4,
        satisfaction: 100,
        avgDeliveryTime: '8 semanas',
        onTimeDelivery: 100
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    }
  ]

  const basicServices = [
    {
      title: 'Desenvolvimento de Websites',
      description: 'Sites institucionais e landing pages',
      detailedDescription: 'Criamos websites profissionais e responsivos para sua empresa. Desde landing pages simples até sites institucionais completos com design moderno, otimização para SEO e hospedagem incluída.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'WordPress', 'Bootstrap'],
      differentials: [
        'Design responsivo',
        'SEO básico incluído',
        'Hospedagem gratuita',
        'Suporte por 30 dias'
      ],
      badge: null,
      estimatedTime: '2-4 semanas',
      priceRange: 'A partir de R$ 800',
      availability: {
        status: 'available',
        nextSlot: '1 semana',
        slotsRemaining: 5
      },
      packages: [
        {
          name: 'Básico',
          price: 'R$ 800',
          features: ['Landing page', 'Design responsivo', 'SEO básico', '30 dias suporte'],
          deliveryTime: '2 semanas',
          support: '30 dias'
        },
        {
          name: 'Profissional',
          price: 'R$ 1.800',
          features: ['Site institucional', '5 páginas', 'Formulário de contato', '60 dias suporte'],
          deliveryTime: '3 semanas',
          support: '60 dias',
          popular: true
        },
        {
          name: 'Premium',
          price: 'R$ 3.200',
          features: ['Site completo', '10 páginas', 'Blog integrado', '90 dias suporte'],
          deliveryTime: '4 semanas',
          support: '90 dias'
        }
      ],
      guarantees: [
        { icon: '✓', text: '30 dias de garantia' },
        { icon: '✓', text: 'Hospedagem incluída' },
        { icon: '✓', text: 'Código-fonte incluído' },
        { icon: '✓', text: 'Suporte pós-entrega' }
      ],
      metrics: {
        projectsCompleted: 8,
        satisfaction: 100,
        avgDeliveryTime: '3 semanas',
        onTimeDelivery: 100
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
        </svg>
      )
    },
    {
      title: 'Manutenção de Sites',
      description: 'Atualizações e correções em sites existentes',
      detailedDescription: 'Ofereço manutenção completa para sites existentes. Atualizações de conteúdo, correções de bugs, melhorias de performance, backup automático e suporte técnico contínuo para manter seu site sempre funcionando perfeitamente.',
      technologies: ['WordPress', 'HTML', 'CSS', 'PHP', 'MySQL'],
      differentials: [
        'Atualizações regulares',
        'Backup automático',
        'Suporte técnico',
        'Melhorias de performance'
      ],
      badge: null,
      estimatedTime: 'Contínuo',
      priceRange: 'A partir de R$ 150/mês',
      availability: {
        status: 'available',
        nextSlot: 'Imediato',
        slotsRemaining: 10
      },
      packages: [
        {
          name: 'Básico',
          price: 'R$ 150/mês',
          features: ['2 atualizações/mês', 'Backup semanal', 'Suporte por email', 'Relatórios mensais'],
          deliveryTime: 'Imediato',
          support: 'Contínuo'
        },
        {
          name: 'Profissional',
          price: 'R$ 300/mês',
          features: ['4 atualizações/mês', 'Backup diário', 'Suporte prioritário', 'Melhorias de SEO'],
          deliveryTime: 'Imediato',
          support: 'Contínuo',
          popular: true
        },
        {
          name: 'Premium',
          price: 'R$ 600/mês',
          features: ['Atualizações ilimitadas', 'Backup em tempo real', 'Suporte 24/7', 'Otimizações avançadas'],
          deliveryTime: 'Imediato',
          support: 'Contínuo'
        }
      ],
        guarantees: [
          { icon: '✓', text: 'Backup garantido' },
          { icon: '✓', text: 'Uptime 99.9%' },
          { icon: '✓', text: 'Suporte contínuo' }
        ],
      metrics: {
        projectsCompleted: 15,
        satisfaction: 100,
        avgDeliveryTime: 'Imediato',
        onTimeDelivery: 100
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      )
    },
    {
      title: 'Consultoria em Tecnologia',
      description: 'Orientação sobre escolhas tecnológicas',
      detailedDescription: 'Ofereço consultoria especializada para ajudar você a tomar as melhores decisões tecnológicas para seu negócio. Análise de requisitos, recomendação de stack tecnológico, arquitetura de sistemas e roadmap de implementação.',
      technologies: ['Análise de Requisitos', 'Arquitetura', 'Roadmap', 'Best Practices'],
      differentials: [
        'Análise personalizada',
        'Recomendações técnicas',
        'Roadmap detalhado',
        'Acompanhamento pós-consulta'
      ],
      badge: null,
      estimatedTime: '1-2 semanas',
      priceRange: 'A partir de R$ 400',
      availability: {
        status: 'available',
        nextSlot: '1 semana',
        slotsRemaining: 3
      },
      packages: [
        {
          name: 'Básico',
          price: 'R$ 400',
          features: ['1 sessão de 2h', 'Relatório básico', 'Recomendações', '30 dias suporte'],
          deliveryTime: '1 semana',
          support: '30 dias'
        },
        {
          name: 'Profissional',
          price: 'R$ 1.000',
          features: ['3 sessões de 2h', 'Relatório detalhado', 'Roadmap completo', '60 dias suporte'],
          deliveryTime: '2 semanas',
          support: '60 dias',
          popular: true
        },
        {
          name: 'Enterprise',
          price: 'R$ 2.000',
          features: ['Consultoria completa', 'Arquitetura detalhada', 'Acompanhamento', '90 dias suporte'],
          deliveryTime: '3 semanas',
          support: '90 dias'
        }
      ],
      guarantees: [
        { icon: '✓', text: 'Relatório detalhado' },
        { icon: '✓', text: 'Recomendações práticas' },
        { icon: '✓', text: 'Acompanhamento pós-consulta' },
        { icon: '✓', text: 'Suporte contínuo' }
      ],
      metrics: {
        projectsCompleted: 12,
        satisfaction: 100,
        avgDeliveryTime: '2 semanas',
        onTimeDelivery: 100
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      title: 'Consultoria em Arquitetura de Software',
      description: 'Design e estruturação de sistemas robustos',
      detailedDescription: 'Ofereço consultoria especializada em arquitetura de software para criar sistemas escaláveis, mantíveis e performáticos. Análise de requisitos, design de arquitetura, escolha de tecnologias e implementação de padrões de desenvolvimento.',
      technologies: ['Microserviços', 'Clean Architecture', 'DDD', 'SOLID', 'Design Patterns'],
      differentials: [
        'Arquitetura escalável',
        'Padrões de desenvolvimento',
        'Documentação técnica',
        'Acompanhamento na implementação'
      ],
      badge: null,
      estimatedTime: '2-4 semanas',
      priceRange: 'A partir de R$ 2.500',
      availability: {
        status: 'available',
        nextSlot: '1 semana',
        slotsRemaining: 3
      },
      packages: [
        {
          name: 'Básico',
          price: 'R$ 2.500',
          features: ['Análise de requisitos', 'Design de arquitetura', 'Documentação básica', '30 dias suporte'],
          deliveryTime: '2 semanas',
          support: '30 dias'
        },
        {
          name: 'Profissional',
          price: 'R$ 4.500',
          features: ['Arquitetura completa', 'Padrões implementados', 'Documentação detalhada', '60 dias suporte'],
          deliveryTime: '3 semanas',
          support: '60 dias',
          popular: true
        },
        {
          name: 'Enterprise',
          price: 'R$ 7.500',
          features: ['Arquitetura enterprise', 'Microserviços', 'Documentação completa', '90 dias suporte'],
          deliveryTime: '4 semanas',
          support: '90 dias'
        }
      ],
      guarantees: [
        { icon: '✓', text: 'Arquitetura validada' },
        { icon: '✓', text: 'Documentação completa' },
        { icon: '✓', text: 'Padrões implementados' },
        { icon: '✓', text: 'Suporte na implementação' }
      ],
      metrics: {
        projectsCompleted: 8,
        satisfaction: 100,
        avgDeliveryTime: '3 semanas',
        onTimeDelivery: 100
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      title: 'Auditoria de Código',
      description: 'Revisão e melhoria de código existente',
      detailedDescription: 'Realizo auditoria completa do seu código existente. Identifico problemas de performance, segurança e manutenibilidade, fornecendo relatório detalhado com sugestões de melhorias e refatoração.',
      technologies: ['Code Review', 'Refactoring', 'Best Practices', 'Security Audit', 'Performance Analysis'],
      differentials: [
        'Análise completa',
        'Relatório detalhado',
        'Sugestões de melhoria',
        'Refatoração incluída'
      ],
      badge: null,
      estimatedTime: '2-4 semanas',
      priceRange: 'A partir de R$ 1.200',
      availability: {
        status: 'available',
        nextSlot: '1 semana',
        slotsRemaining: 2
      },
      packages: [
        {
          name: 'Básico',
          price: 'R$ 1.200',
          features: ['Auditoria básica', 'Relatório simples', 'Sugestões gerais', '30 dias suporte'],
          deliveryTime: '2 semanas',
          support: '30 dias'
        },
        {
          name: 'Profissional',
          price: 'R$ 2.500',
          features: ['Auditoria completa', 'Relatório detalhado', 'Refatoração básica', '60 dias suporte'],
          deliveryTime: '3 semanas',
          support: '60 dias',
          popular: true
        },
        {
          name: 'Enterprise',
          price: 'R$ 5.000',
          features: ['Auditoria avançada', 'Relatório executivo', 'Refatoração completa', '90 dias suporte'],
          deliveryTime: '4 semanas',
          support: '90 dias'
        }
      ],
      guarantees: [
        { icon: '✓', text: 'Relatório detalhado' },
        { icon: '✓', text: 'Sugestões práticas' },
        { icon: '✓', text: 'Refatoração incluída' },
        { icon: '✓', text: 'Suporte pós-auditoria' }
      ],
      metrics: {
        projectsCompleted: 9,
        satisfaction: 100,
        avgDeliveryTime: '3 semanas',
        onTimeDelivery: 100
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Configuração de Domínio e Hospedagem',
      description: 'Setup completo de domínio e hospedagem',
      detailedDescription: 'Configuro seu domínio e hospedagem de forma profissional. Registro de domínio, configuração de DNS, setup de hospedagem, SSL gratuito e orientações para gerenciar seu site.',
      technologies: ['DNS', 'SSL', 'Hospedagem', 'Domínio', 'Email'],
      differentials: [
        'Setup completo',
        'SSL gratuito',
        'Orientação personalizada',
        'Suporte técnico'
      ],
      badge: null,
      estimatedTime: '1-2 dias',
      priceRange: 'A partir de R$ 200',
      availability: {
        status: 'available',
        nextSlot: 'Imediato',
        slotsRemaining: 8
      },
      packages: [
        {
          name: 'Básico',
          price: 'R$ 200',
          features: ['Configuração domínio', 'Setup hospedagem', 'SSL básico', '7 dias suporte'],
          deliveryTime: '1 dia',
          support: '7 dias'
        },
        {
          name: 'Profissional',
          price: 'R$ 400',
          features: ['Configuração completa', 'SSL avançado', 'Email corporativo', '30 dias suporte'],
          deliveryTime: '2 dias',
          support: '30 dias',
          popular: true
        },
        {
          name: 'Premium',
          price: 'R$ 600',
          features: ['Setup premium', 'SSL wildcard', 'Múltiplos emails', '60 dias suporte'],
          deliveryTime: '2 dias',
          support: '60 dias'
        }
      ],
      guarantees: [
        { icon: '✓', text: 'Setup garantido' },
        { icon: '✓', text: 'SSL funcionando' },
        { icon: '✓', text: 'Orientação completa' },
        { icon: '✓', text: 'Suporte pós-configuração' }
      ],
      metrics: {
        projectsCompleted: 20,
        satisfaction: 100,
        avgDeliveryTime: '1 dia',
        onTimeDelivery: 100
      },
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      )
    }
  ]

  const stats = [
    { number: '4+', label: 'Anos de Experiência' },
    { number: '20+', label: 'Tecnologias Dominadas' },
    { number: '100%', label: 'Projetos Entregues' },
    { number: '24/7', label: 'Suporte Técnico' }
  ]

  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="container-max">
        {/* Tab Navigation - Hidden on Mobile */}
        <div className="hidden md:flex justify-center mb-16 overflow-x-auto px-4">
          <div className="bg-white rounded-full p-1 border border-gray-200 inline-flex min-w-max">
            <button
              onClick={() => toggleSection('about')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 whitespace-nowrap text-sm sm:px-8 sm:text-base ${
                activeSection === 'about'
                  ? 'bg-black text-white'
                  : 'text-gray-600 hover:text-black hover:bg-gray-50'
              }`}
            >
              Sobre
            </button>
            <button
              onClick={() => toggleSection('services')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 whitespace-nowrap text-sm sm:px-8 sm:text-base ${
                activeSection === 'services'
                  ? 'bg-black text-white'
                  : 'text-gray-600 hover:text-black hover:bg-gray-50'
              }`}
            >
              Serviços
            </button>
            <button
              onClick={() => toggleSection('skills')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 whitespace-nowrap text-sm sm:px-8 sm:text-base ${
                activeSection === 'skills'
                  ? 'bg-black text-white'
                  : 'text-gray-600 hover:text-black hover:bg-gray-50'
              }`}
            >
              Habilidades
            </button>
            <button
              onClick={() => toggleSection('projects')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 whitespace-nowrap text-sm sm:px-8 sm:text-base ${
                activeSection === 'projects'
                  ? 'bg-black text-white'
                  : 'text-gray-600 hover:text-black hover:bg-gray-50'
              }`}
            >
              Projetos
            </button>
            <button
              onClick={() => toggleSection('contact')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 whitespace-nowrap text-sm sm:px-8 sm:text-base ${
                activeSection === 'contact'
                  ? 'bg-black text-white'
                  : 'text-gray-600 hover:text-black hover:bg-gray-50'
              }`}
            >
              Contato
            </button>
          </div>
        </div>

        {/* About Section */}
        <AnimatePresence>
          {activeSection === 'about' && (
          <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden"
            >
              {/* Main About Content */}
              <div className="space-y-20">
                {/* Hero Introduction with Photo */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="relative"
                >
                  <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 lg:mb-16">
                  {/* Text Content */}
                    <div className="order-2 lg:order-1">
                      <h2 className="text-base xs:text-lg sm:text-2xl md:text-4xl lg:text-5xl font-bold text-black mb-3 sm:mb-4 md:mb-6 leading-relaxed">
                        <span className="block">
                          Software Engineer
                        </span>
                        <span className="block text-xs xs:text-sm sm:text-lg md:text-xl lg:text-2xl font-medium text-gray-600 mt-2">
                          Criando Sistemas que Escalam
                        </span>
                      </h2>
                      <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed mb-4 sm:mb-6 md:mb-8">
                        Especialista em desenvolvimento de software com foco em
                        <span className="font-semibold text-black"> arquiteturas escaláveis</span>,
                        <span className="font-semibold text-black"> sistemas de alta performance</span> e
                        <span className="font-semibold text-black"> soluções que crescem com o negócio</span>.
                      </p>

                      {/* Professional Highlights */}
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-black">4+</div>
                          <div className="text-sm text-gray-600">Anos de Experiência</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-black">10+</div>
                          <div className="text-sm text-gray-600">Projetos Entregues</div>
                        </div>
                      </div>

                      {/* Tech Stack Preview */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {['React', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL', 'AWS'].map((tech, index) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                            className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-medium hover:bg-gray-200 transition-colors duration-200"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>

                      {/* Quick Info Cards */}
                      <div className="flex flex-wrap gap-3 sm:gap-4">
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.6, delay: 0.4 }}
                          className="flex items-center bg-white px-3 py-2 rounded-full shadow-md border border-gray-100 text-xs sm:text-sm"
                        >
                          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-100 rounded-full flex items-center justify-center mr-2 sm:mr-3">
                            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <span className="font-medium text-gray-700">Disponível para contratos</span>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.6, delay: 0.5 }}
                          className="flex items-center bg-white px-3 py-2 rounded-full shadow-md border border-gray-100 text-xs sm:text-sm"
                        >
                          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-100 rounded-full flex items-center justify-center mr-2 sm:mr-3">
                            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
                          <span className="font-medium text-gray-700">Espírito Santo, BR</span>
                        </motion.div>
              </div>
            </div>

                    {/* Photo Section */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="order-1 lg:order-2"
                    >
                      <div className="relative p-4">
                        {/* Floating Elements */}
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            x: [0, 5, -5, 0],
                            y: [0, -3, 3, 0]
                          }}
                          transition={{
                            duration: 0.6,
                            delay: 1.2,
                            x: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                            y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
                          }}
                          className="absolute top-2 left-2 z-20 hidden sm:block"
                        >
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center shadow-lg">
                            <SiReact className="text-xs text-black" />
                  </div>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            x: [0, -3, 3, 0],
                            y: [0, 4, -4, 0]
                          }}
                          transition={{
                            duration: 0.6,
                            delay: 1.4,
                            x: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 },
                            y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }
                          }}
                          className="absolute top-3 right-3 z-20 hidden sm:block"
                        >
                          <div className="w-7 h-7 bg-gray-300 rounded-full flex items-center justify-center shadow-lg">
                            <SiJavascript className="text-xs text-black" />
                          </div>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            x: [0, 4, -4, 0],
                            y: [0, -2, 2, 0]
                          }}
                          transition={{
                            duration: 0.6,
                            delay: 1.6,
                            x: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.6 },
                            y: { duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }
                          }}
                          className="absolute top-1/2 left-1 transform -translate-y-1/2 z-20 hidden sm:block"
                        >
                          <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center shadow-lg">
                            <SiNodedotjs className="text-xs text-white" />
                          </div>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            x: [0, -2, 2, 0],
                            y: [0, 3, -3, 0]
                          }}
                          transition={{
                            duration: 0.6,
                            delay: 1.8,
                            x: { duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.9 },
                            y: { duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }
                          }}
                          className="absolute bottom-3 right-2 z-20 hidden sm:block"
                        >
                          <div className="w-6 h-6 bg-gray-500 rounded-full flex items-center justify-center shadow-lg">
                            <SiPython className="text-xs text-white" />
                          </div>
                        </motion.div>

                        {/* Main Photo */}
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          className="relative w-80 h-80 mx-auto z-10"
                        >
                          <div className="w-full h-full rounded-2xl overflow-hidden shadow-xl border-2 border-gray-300 hover:border-gray-400 transition-all duration-300">
                              <img
                                src="/hugo.jpg"
                              alt="Hugo Dalmasio - Software Engineer"
                                className="w-full h-full object-cover object-center"
                              />
            </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>

                </motion.div>

                {/* Combined Technical Approach & Why Choose Section */}
                <ScrollReveal direction="up" delay={0.2}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="bg-gradient-to-b from-gray-50 to-white rounded-3xl p-6 sm:p-8 md:p-12 shadow-lg"
                >
                  <div className="text-center mb-8 sm:mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-black to-gray-800 rounded-full mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-black mb-3 sm:mb-4">Abordagem Técnica</h3>
                    <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
                      Metodologias ágeis combinadas com engenharia de software para entregar resultados excepcionais
                    </p>
                </div>

                  <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                    {/* Value 1 */}
                    <ScrollReveal direction="left" delay={0.3}>
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                      className="text-center group"
                    >
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-200 to-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                        </svg>
                      </div>
                      <h4 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">Arquitetura Orientada ao Usuário</h4>
                      <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                          Desenvolvimento focado na experiência do usuário, criando interfaces intuitivas e sistemas que convertem.
                      </p>
                      <div className="mt-3 flex justify-center">
                        <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
                      </div>
                    </motion.div>
                    </ScrollReveal>

                    {/* Value 2 */}
                    <ScrollReveal direction="up" delay={0.4}>
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                      className="text-center group"
                    >
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-green-200 to-green-400 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <h4 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">Performance & Escalabilidade</h4>
                      <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                          Sistemas otimizados para alta performance, implementando padrões de arquitetura que suportam crescimento exponencial.
                      </p>
                      <div className="mt-3 flex justify-center">
                        <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-green-400 to-transparent"></div>
                      </div>
                    </motion.div>
                    </ScrollReveal>

                    {/* Value 3 */}
                    <ScrollReveal direction="right" delay={0.5}>
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.7 }}
                      className="text-center group"
                    >
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-purple-200 to-purple-400 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                      <h4 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">Inovação & Tecnologia</h4>
                      <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                          Adoção proativa de tecnologias emergentes, transformando tendências em soluções práticas que geram valor real.
                      </p>
                      <div className="mt-3 flex justify-center">
                        <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent"></div>
                      </div>
                    </motion.div>
                    </ScrollReveal>
                  </div>

                  {/* Why Choose My Services Subsection */}
                  <ScrollReveal direction="up" delay={0.6}>
                    <div className="mt-16 pt-8 border-t border-gray-200">
                    <div className="text-center mb-8 sm:mb-12">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full mb-4">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h4 className="text-xl sm:text-2xl font-bold text-black mb-3 sm:mb-4">Por que escolher meus serviços?</h4>
                      <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
                        Diferenciais únicos que garantem resultados excepcionais para seu projeto
                      </p>
                    </div>

                      <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                        {/* Why Choose 1 */}
                        <ScrollReveal direction="left" delay={0.7}>
                          <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="text-center group"
                          >
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-orange-200 to-orange-400 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                              </svg>
                            </div>
                            <h5 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">Mergulho no Projeto</h5>
                            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                              Desenvolvimento de ponta-a-ponta, desde a concepção até a entrega. Entendo profundamente seu negócio para criar soluções que realmente funcionam.
                            </p>
                </motion.div>
                        </ScrollReveal>

                        {/* Why Choose 2 */}
                        <ScrollReveal direction="up" delay={0.8}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="text-center group"
                  >
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-teal-200 to-teal-400 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                        </svg>
                      </div>
                            <h5 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">Suporte Contínuo</h5>
                            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                              Acompanhamento completo do projeto, desde o planejamento até a manutenção. Seu sucesso é minha prioridade, com suporte dedicado.
                            </p>
                  </motion.div>
                        </ScrollReveal>

                        {/* Why Choose 3 */}
                        <ScrollReveal direction="right" delay={0.9}>
                  <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                            className="text-center group"
                          >
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-pink-200 to-pink-400 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                            <h5 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">Foco no Usuário</h5>
                            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                              Desenvolvimento centrado na experiência do usuário. Cada decisão é guiada pela perspectiva de quem vai usar o sistema.
                            </p>
                  </motion.div>
                        </ScrollReveal>
                      </div>

                      {/* CTA Buttons */}
                      <ScrollReveal direction="up" delay={1.0}>
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-8">
                          <motion.button
                            onClick={() => {
                              setActiveSection('services')
                              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
                            }}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-black text-white px-8 py-4 rounded-full font-medium transition-all duration-300 hover:bg-gray-800 shadow-lg hover:shadow-xl"
                          >
                            <span className="flex items-center justify-center gap-2">
                              Serviços Oferecidos
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                            </span>
                          </motion.button>
                          <motion.button
                            onClick={() => {
                              setActiveSection('contact')
                              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
                            }}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="border-2 border-black text-black px-8 py-4 rounded-full font-medium transition-all duration-300 hover:bg-black hover:text-white shadow-lg hover:shadow-xl"
                          >
                            <span className="flex items-center justify-center gap-2">
                              Iniciar Projeto
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                              </svg>
                            </span>
                          </motion.button>
                    </div>
                      </ScrollReveal>
                      </div>
                  </ScrollReveal>
                </motion.div>


                {/* Timeline Section */}
                <ScrollReveal direction="up" delay={0.4}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                    className="relative mt-16 mb-16"
                >
                  <div className="text-center mb-12">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                        className="inline-block p-4 bg-gradient-to-r from-black to-gray-800 rounded-full mb-6 shadow-lg"
                    >
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
          </motion.div>
                      <h3 className="text-3xl font-bold text-black mb-3">Experiência</h3>
                      <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-4">
                        Minha jornada de crescimento e evolução na tecnologia
                      </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-black to-gray-600 mx-auto"></div>
        </div>

                  <div className="relative">
                    {/* Timeline line */}
                    <motion.div 
                      className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-black via-gray-600 to-gray-400"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 2.5, ease: "easeOut" }}
                      style={{ transformOrigin: "top" }}
                    ></motion.div>

                    <div className="space-y-8 sm:space-y-12">
                      {/* 2021 - First Contact with Technology */}
                      <ScrollReveal direction="left" delay={0.5}>
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="relative flex items-start"
                      >
        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white z-10"
                        >
                          <span className="text-white font-bold text-sm">2021</span>
                        </motion.div>
                        <div className="ml-6 sm:ml-8 flex-1 bg-gradient-to-r from-gray-50 to-white rounded-2xl shadow-lg p-4 sm:p-6 border-l-4 border-gray-400 hover:shadow-xl transition-all duration-300">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-2">
                            <h4 className="text-lg sm:text-xl font-bold text-black">Primeiro Contato com Tecnologia</h4>
                            <span className="px-3 py-1 bg-gray-400 text-white text-xs rounded-full font-medium self-start sm:self-auto">Início</span>
                          </div>
                          <p className="text-gray-600 text-xs sm:text-sm mb-3 font-medium">Curiosidade • Autodidatismo • Lógica de Programação</p>
                          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                            Minha jornada começou com a curiosidade sobre como as aplicações funcionam.
                            Explorei conceitos básicos de lógica de programação, algoritmos e resolução de problemas.
                            Foi o momento de descoberta que despertou minha paixão pela tecnologia e desenvolvimento.
                          </p>
                        </div>
                      </motion.div>
                      </ScrollReveal>

                      {/* 2022 - Frontend Fundamentals */}
                      <ScrollReveal direction="left" delay={0.6}>
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="relative flex items-start"
                      >
        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center shadow-lg border-4 border-white z-10"
                        >
                          <span className="text-white font-bold text-sm">2022</span>
                        </motion.div>
                        <div className="ml-6 sm:ml-8 flex-1 bg-gradient-to-r from-gray-50 to-white rounded-2xl shadow-lg p-4 sm:p-6 border-l-4 border-gray-600 hover:shadow-xl transition-all duration-300">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-2">
                            <h4 className="text-lg sm:text-xl font-bold text-black">Fundamentos do Frontend</h4>
                            <span className="px-3 py-1 bg-gray-600 text-white text-xs rounded-full font-medium self-start sm:self-auto">Frontend</span>
                          </div>
                          <p className="text-gray-600 text-xs sm:text-sm mb-3 font-medium">HTML • CSS • JavaScript Básico</p>
                          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                            Iniciei minha jornada aprendendo os fundamentos do desenvolvimento web.
                            Desde estruturas básicas de HTML até manipulação do DOM com JavaScript puro,
                            estabeleci as bases sólidas para minha carreira em tecnologia.
                          </p>
                        </div>
                      </motion.div>
                      </ScrollReveal>

                      {/* 2022 - Advanced Frontend */}
                      <ScrollReveal direction="left" delay={0.7}>
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="relative flex items-start"
                      >
                        <motion.div
              whileHover={{ scale: 1.1 }}
                          className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-gray-500 to-gray-600 rounded-full flex items-center justify-center shadow-lg border-4 border-white z-10"
                        >
                          <span className="text-white font-bold text-sm">2023</span>
                        </motion.div>
                        <div className="ml-6 sm:ml-8 flex-1 bg-gradient-to-r from-gray-50 to-white rounded-2xl shadow-lg p-4 sm:p-6 border-l-4 border-gray-500 hover:shadow-xl transition-all duration-300">
                          <h4 className="text-lg sm:text-xl font-bold text-black mb-3">Frontend Avançado & Frameworks</h4>
                          <p className="text-gray-600 text-xs sm:text-sm mb-3 font-medium">React • TypeScript • Tailwind CSS</p>
                          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                            Evoluí minhas habilidades aprendendo frameworks modernos e ferramentas avançadas.
                            Dominei React para criar interfaces interativas, TypeScript para código mais robusto,
                            e Tailwind CSS para desenvolvimento rápido e consistente de UI.
                          </p>
                        </div>
                      </motion.div>
                      </ScrollReveal>

                      {/* 2023 - Backend Development */}
                      <ScrollReveal direction="left" delay={0.8}>
            <motion.div
                        initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                        className="relative flex items-start"
                      >
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-gray-700 to-gray-800 rounded-full flex items-center justify-center shadow-lg border-4 border-white z-10"
                        >
                          <span className="text-white font-bold text-sm">2024</span>
                        </motion.div>
                        <div className="ml-6 sm:ml-8 flex-1 bg-gradient-to-r from-gray-50 to-white rounded-2xl shadow-lg p-4 sm:p-6 border-l-4 border-gray-700 hover:shadow-xl transition-all duration-300">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-2">
                            <h4 className="text-lg sm:text-xl font-bold text-black">Desenvolvimento Backend & APIs</h4>
                            <span className="px-3 py-1 bg-gray-700 text-white text-xs rounded-full font-medium self-start sm:self-auto">Backend</span>
                          </div>
                          <p className="text-gray-600 text-xs sm:text-sm mb-3 font-medium">Node.js • Express • PostgreSQL • REST APIs</p>
                          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                            Expandí minhas habilidades para o lado servidor, aprendendo Node.js, Express e bancos de dados.
                            Desenvolvi APIs REST robustas, implementei autenticação e segurança,
                            e integrei sistemas complexos com diferentes tecnologias.
                          </p>
                    </div>
                      </motion.div>
                      </ScrollReveal>

                      {/* 2024 - Full Stack Mastery */}
                      <ScrollReveal direction="left" delay={0.9}>
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="relative flex items-start"
                      >
        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center shadow-lg border-4 border-white z-10"
                        >
                          <span className="text-white font-bold text-sm">2025</span>
                        </motion.div>
                        <div className="ml-6 sm:ml-8 flex-1 bg-gradient-to-r from-gray-50 to-white rounded-2xl shadow-lg p-4 sm:p-6 border-l-4 border-gray-800 hover:shadow-xl transition-all duration-300">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-2">
                            <h4 className="text-lg sm:text-xl font-bold text-black">Full Stack Mastery & Projetos Complexos</h4>
                            <span className="px-3 py-1 bg-gray-800 text-white text-xs rounded-full font-medium self-start sm:self-auto">Full Stack</span>
                          </div>
                          <p className="text-gray-600 text-xs sm:text-sm mb-3 font-medium">Projetos Completos • DevOps • Arquitetura</p>
                          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                            Solidifiquei minhas habilidades como desenvolvedor full stack, integrando frontend e backend
                            em projetos complexos e escaláveis. Implementei DevOps, arquitetura de microsserviços,
                            e trabalhei em projetos de blockchain e aplicações mobile de ponta a ponta.
                          </p>
                        </div>
                      </motion.div>
                      </ScrollReveal>

                      {/* 2025 - Future Technologies & Innovation */}
                      <ScrollReveal direction="left" delay={1.0}>
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.9 }}
                        className="relative flex items-start"
                      >
        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-gray-900 to-black rounded-full flex items-center justify-center shadow-lg border-4 border-white z-10"
                        >
                          <span className="text-white font-bold text-sm">2026</span>
                        </motion.div>
                        <div className="ml-6 sm:ml-8 flex-1 bg-gradient-to-r from-gray-50 to-white rounded-2xl shadow-lg p-4 sm:p-6 border-l-4 border-gray-900 hover:shadow-xl transition-all duration-300">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-2">
                            <h4 className="text-lg sm:text-xl font-bold text-black">Tecnologias Emergentes & Inovação</h4>
                            <span className="px-3 py-1 bg-black text-white text-xs rounded-full font-medium self-start sm:self-auto">Futuro</span>
                          </div>
                          <p className="text-gray-600 text-xs sm:text-sm mb-3 font-medium">IA • Web3 • Edge Computing • Metaverso</p>
                          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                            Explorando as fronteiras da tecnologia, mergulhando em inteligência artificial,
                            desenvolvimento Web3 avançado, computação de borda e experiências imersivas.
                            Criando soluções inovadoras que antecipam as necessidades do futuro digital.
                          </p>
                    </div>
                      </motion.div>
                      </ScrollReveal>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>

                {/* Mission & Vision */}
                <ScrollReveal direction="up" delay={0.6}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                    className="grid md:grid-cols-2 gap-8 mt-16 mb-16"
                >
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="relative group"
                  >
                    <div className="relative bg-white rounded-2xl shadow-lg p-8 border border-gray-100 group-hover:shadow-xl transition-all duration-300 hover:border-gray-200">
                      <div className="text-center mb-6">
                        <motion.div
                          className="inline-block p-4 bg-gradient-to-br from-black to-gray-800 rounded-full mb-4"
                        >
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </motion.div>
                        <h3 className="text-2xl font-bold text-black mb-2">Missão</h3>
                        <div className="w-16 h-1 bg-gradient-to-r from-black to-gray-600 mx-auto"></div>
                      </div>
                      <p className="text-gray-700 leading-relaxed text-center">
                        Desenvolver soluções de software de classe mundial que impulsionam a transformação digital
                        e criam valor sustentável para empresas e usuários finais.
                      </p>
                      <div className="mt-4 flex justify-center">
                        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-black to-transparent"></div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -5 }}
                    className="relative group"
                  >
                    <div className="relative bg-white rounded-2xl shadow-lg p-8 border border-gray-100 group-hover:shadow-xl transition-all duration-300 hover:border-gray-200">
                      <div className="text-center mb-6">
                        <motion.div
                          className="inline-block p-4 bg-gradient-to-br from-black to-gray-800 rounded-full mb-4"
                        >
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </motion.div>
                        <h3 className="text-2xl font-bold text-black mb-2">Visão</h3>
                        <div className="w-16 h-1 bg-gradient-to-r from-black to-gray-600 mx-auto"></div>
                      </div>
                      <p className="text-gray-700 leading-relaxed text-center">
                        Tornar-me referência em engenharia de software, liderando projetos de grande impacto
                        e contribuindo para o avanço tecnológico da indústria.
                      </p>
                      <div className="mt-4 flex justify-center">
                        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-black to-transparent"></div>
                    </div>
                    </div>
                  </motion.div>
                </motion.div>
              </ScrollReveal>
              </ScrollReveal>

              </div>
          </motion.div>
          )}
        </AnimatePresence>

        {/* Services Section */}
        <AnimatePresence>
          {activeSection === 'services' && (
                <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden"
                >
              {/* Serviços Básicos Section */}
                  <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full mb-6">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                  </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
                  Serviços Básicos
                </h2>
                <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-8">
                  Soluções acessíveis para começar sua presença digital
                </p>
                <div className="inline-flex items-center bg-green-100 px-4 py-2 rounded-full text-sm font-medium text-green-700">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                  6 Serviços Básicos
                          </div>
                        </div>

              <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
                {basicServices.map((service, index) => (
                  <ScrollReveal key={service.title} direction="up" delay={index * 0.1}>
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className={`relative p-5 rounded-2xl text-center group cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300 border min-h-92 flex flex-col ${
                        index % 2 === 0
                          ? 'bg-white border-gray-200 hover:border-gray-400 hover:shadow-2xl hover:shadow-gray-200/50'
                          : 'bg-black border-gray-700 hover:border-gray-500 hover:shadow-2xl hover:shadow-gray-900/50'
                      }`}
                    >
                      {/* Icon Container */}
                      <div className="flex justify-center mb-3">
                        <div className={`relative inline-flex items-center justify-center w-14 h-14 rounded-full transition-all duration-500 group-hover:scale-110 ${
                          index % 2 === 0
                            ? 'bg-gray-100 text-gray-700 group-hover:bg-gray-200'
                            : 'bg-gray-800 text-gray-300 group-hover:bg-gray-700'
                        }`}>
                          <div className="text-2xl group-hover:scale-110 transition-transform duration-500 flex items-center justify-center">
                            {service.icon}
                  </div>
                </div>
              </div>

                      {/* Content */}
                      <div className="relative z-10 flex-1 flex flex-col">
                        <div className="flex-1">
                          <h4 className={`font-bold mb-3 text-lg leading-tight transition-colors duration-300 ${
                            index % 2 === 0 ? 'text-gray-900 group-hover:text-black' : 'text-white group-hover:text-gray-100'
                          }`}>
                            {service.title}
                          </h4>
                          <p className={`text-sm leading-relaxed transition-all duration-500 mb-4 ${
                            index % 2 === 0
                              ? 'text-gray-600 opacity-80 group-hover:opacity-100 group-hover:text-gray-700'
                              : 'text-gray-300 opacity-80 group-hover:opacity-100 group-hover:text-gray-200'
                          }`}>
                            {service.description}
                          </p>

                          {/* Technologies */}
                          <div className="flex flex-wrap gap-1 mb-4 justify-center">
                            {service.technologies.slice(0, 3).map((tech, techIndex) => (
                              <span
                                key={techIndex}
                                className={`px-2 py-1 text-xs rounded-full font-medium ${
                                  index % 2 === 0
                                    ? 'bg-gray-100 text-gray-600'
                                    : 'bg-gray-700 text-gray-300'
                                }`}
                              >
                                {tech}
                              </span>
                            ))}
                            {service.technologies.length > 3 && (
                              <span
                                className={`px-2 py-1 text-xs rounded-full font-medium ${
                                  index % 2 === 0
                                    ? 'bg-gray-100 text-gray-600'
                                    : 'bg-gray-700 text-gray-300'
                                }`}
                              >
                                +{service.technologies.length - 2}
                              </span>
                            )}
                          </div>

                          {/* Key Differentials */}
                          <div className="space-y-1 mb-4">
                            {service.differentials.slice(0, 2).map((diff, diffIndex) => (
                              <div key={diffIndex} className="flex items-center justify-center text-xs">
                                <svg className={`w-3 h-3 mr-2 ${
                                  index % 2 === 0 ? 'text-green-500' : 'text-green-400'
                                }`} fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                                <span className={`${
                                  index % 2 === 0 ? 'text-gray-600' : 'text-gray-300'
                                }`}>
                                  {diff}
                                </span>
                          </div>
                            ))}
                        </div>
                      </div>
                  </div>

                      {/* Saiba Mais Button - Fixed at bottom */}
                      <motion.button
                        onClick={() => openServiceModal(service)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 mt-auto ${
                          index % 2 === 0
                            ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        }`}
                      >
                        Saiba Mais
                      </motion.button>

                </motion.div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Serviços Especializados Section */}
              <div className="text-center mb-12">
              <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="inline-block p-4 bg-gradient-to-r from-black to-gray-800 rounded-full mb-6 shadow-lg"
            >
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </motion.div>
                <h3 className="text-2xl md:text-3xl font-bold text-black mb-3">
                  Serviços Especializados
                </h3>
                <div className="w-24 h-1 bg-gradient-to-r from-black to-gray-600 mx-auto mb-4"></div>
                <p className="text-gray-600 text-base max-w-2xl mx-auto leading-relaxed mb-4">
                  Soluções completas e personalizadas para transformar suas ideias em realidade digital,
                  com foco em qualidade, performance e experiência do usuário.
                </p>
                <div className="inline-flex items-center bg-gray-100 px-4 py-2 rounded-full text-sm font-medium text-gray-700">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                  12 Serviços Especializados
                          </div>
                  </div>

              <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
                {services.map((service, index) => (
                  <ScrollReveal key={service.title} direction="up" delay={index * 0.1}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`relative p-5 rounded-2xl text-center group cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300 border min-h-92 flex flex-col ${
                      index % 2 === 0
                        ? 'bg-white border-gray-200 hover:border-gray-400 hover:shadow-2xl hover:shadow-gray-200/50'
                        : 'bg-black border-gray-700 hover:border-gray-500 hover:shadow-2xl hover:shadow-gray-900/50'
                    }`}
                  >

                    {/* Icon Container */}
                    <div className="flex justify-center mb-3">
                      <div className={`relative inline-flex items-center justify-center w-14 h-14 rounded-full transition-all duration-500 group-hover:scale-110 ${
                      index % 2 === 0
                        ? 'bg-gray-100 text-gray-700 group-hover:bg-gray-200'
                        : 'bg-gray-800 text-gray-300 group-hover:bg-gray-700'
                    }`}>
                        <div className="text-2xl group-hover:scale-110 transition-transform duration-500 flex items-center justify-center">
                        {service.icon}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 flex-1 flex flex-col">
                      <div className="flex-1">
                      <h4 className={`font-bold mb-3 text-lg leading-tight transition-colors duration-300 ${
                        index % 2 === 0 ? 'text-gray-900 group-hover:text-black' : 'text-white group-hover:text-gray-100'
                      }`}>
                  {service.title}
                      </h4>
                        <p className={`text-sm leading-relaxed transition-all duration-500 mb-4 ${
                        index % 2 === 0
                          ? 'text-gray-600 opacity-80 group-hover:opacity-100 group-hover:text-gray-700'
                          : 'text-gray-300 opacity-80 group-hover:opacity-100 group-hover:text-gray-200'
                      }`}>
                        {service.description}
                      </p>

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-1 mb-4 justify-center">
                          {service.technologies.slice(0, 3).map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className={`px-2 py-1 text-xs rounded-full font-medium ${
                                index % 2 === 0
                                  ? 'bg-gray-100 text-gray-600'
                                  : 'bg-gray-700 text-gray-300'
                              }`}
                            >
                              {tech}
                            </span>
                          ))}
                          {service.technologies.length > 3 && (
                            <span
                              className={`px-2 py-1 text-xs rounded-full font-medium ${
                                index % 2 === 0
                                  ? 'bg-gray-100 text-gray-600'
                                  : 'bg-gray-700 text-gray-300'
                              }`}
                            >
                              +{service.technologies.length - 3}
                            </span>
                          )}
                  </div>

                        {/* Key Differentials */}
                        <div className="space-y-1 mb-4">
                          {service.differentials.slice(0, 2).map((diff, diffIndex) => (
                            <div key={diffIndex} className="flex items-center justify-center text-xs">
                              <svg className={`w-3 h-3 mr-2 ${
                                index % 2 === 0 ? 'text-green-500' : 'text-green-400'
                              }`} fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                              <span className={`${
                                index % 2 === 0 ? 'text-gray-600' : 'text-gray-300'
                              }`}>
                                {diff}
                              </span>
                            </div>
                          ))}
                          </div>
                        </div>
                      </div>

                    {/* Saiba Mais Button - Fixed at bottom */}
                    <motion.button
                      onClick={() => openServiceModal(service)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 mt-auto ${
                      index % 2 === 0
                          ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      }`}
                    >
                      Saiba Mais
                    </motion.button>

                  </motion.div>
                  </ScrollReveal>
                ))}
              </div>


              {/* Como Funciona Section */}
              <ScrollReveal direction="up" delay={0.4}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg border border-gray-100 mb-8"
                >
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-black to-gray-800 rounded-full mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-black mb-3">Como Funciona</h3>
                    <p className="text-gray-600 text-base max-w-2xl mx-auto">
                      Processo estruturado e transparente para garantir o sucesso do seu projeto
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Step 1 */}
                    <ScrollReveal direction="left" delay={0.5}>
                      <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="text-center group"
                      >
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-200 to-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                          </svg>
                        </div>
                        <h4 className="text-lg font-bold text-black mb-2">1. Planejamento & Análise</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          Análise detalhada dos requisitos, definição de escopo, arquitetura técnica e cronograma de desenvolvimento.
                        </p>
                        <div className="mt-3 flex justify-center">
                          <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
                        </div>
                      </motion.div>
                    </ScrollReveal>

                    {/* Step 2 */}
                    <ScrollReveal direction="up" delay={0.6}>
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="text-center group"
                      >
                        <div className="w-16 h-16 bg-gradient-to-br from-green-200 to-green-400 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                          </svg>
                        </div>
                        <h4 className="text-lg font-bold text-black mb-2">2. Desenvolvimento & Testes</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          Desenvolvimento ágil com sprints, testes contínuos, revisões de código e feedback constante.
                        </p>
                        <div className="mt-3 flex justify-center">
                          <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-green-400 to-transparent"></div>
                        </div>
                      </motion.div>
                    </ScrollReveal>

                    {/* Step 3 */}
                    <ScrollReveal direction="right" delay={0.7}>
                      <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                        className="text-center group"
                      >
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-200 to-purple-400 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <h4 className="text-lg font-bold text-black mb-2">3. Entrega & Suporte</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          Deploy em produção, documentação completa, treinamento da equipe e suporte contínuo.
                        </p>
                        <div className="mt-3 flex justify-center">
                          <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent"></div>
                        </div>
                      </motion.div>
                    </ScrollReveal>
                  </div>
                </motion.div>
              </ScrollReveal>

              {/* FAQ Section */}
              <ScrollReveal direction="up" delay={0.9}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                  className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 mb-8"
                >
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-black to-gray-800 rounded-full mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-black mb-3">Perguntas Frequentes</h3>
                      <p className="text-gray-600 text-base max-w-2xl mx-auto">
                        Dúvidas comuns sobre meus serviços e processos
                      </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* FAQ Items */}
                    {[
                      {
                        question: "Quais tipos de projetos você desenvolve?",
                        answer: "Desenvolvo aplicações web completas, sistemas personalizados, e-commerce, APIs, automações, aplicativos mobile e consultoria em arquitetura de software. Desde projetos básicos até sistemas enterprise."
                      },
                      {
                        question: "Qual a diferença entre Serviços Básicos e Especializados?",
                        answer: "Serviços Básicos são soluções mais simples como websites, manutenção e consultoria básica (R$ 200-3.200). Serviços Especializados incluem sistemas complexos, automações avançadas e arquiteturas enterprise (R$ 8.000-25.000)."
                      },
                      {
                        question: "Como funciona o processo de desenvolvimento?",
                        answer: "1) Análise de requisitos, 2) Proposta e orçamento, 3) Planejamento e cronograma, 4) Desenvolvimento com acompanhamento semanal, 5) Testes e ajustes, 6) Entrega e suporte pós-entrega."
                      },
                      {
                        question: "Você oferece suporte após a entrega?",
                        answer: "Sim! Todos os projetos incluem suporte pós-entrega de 30 a 90 dias, dependendo do tipo de serviço. Para manutenção contínua, ofereço planos mensais a partir de R$ 150/mês."
                      },
                      {
                        question: "Posso solicitar alterações durante o desenvolvimento?",
                        answer: "Sim, mas alterações significativas podem impactar o prazo e custo. Pequenos ajustes são incluídos, mas mudanças maiores precisam ser avaliadas e podem gerar custos adicionais."
                      },
                      {
                        question: "Como é feito o pagamento?",
                        answer: "Trabalho com pagamento em etapas: 50% na assinatura do contrato, 30% na metade do projeto e 20% na entrega. Para projetos menores, aceito pagamento à vista com desconto."
                      }
                    ].map((faq, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 1.0 + index * 0.1 }}
                        className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300"
                      >
                        <h4 className="font-bold text-black mb-2">{faq.question}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </ScrollReveal>

              {/* CTA Buttons */}
              <ScrollReveal direction="up" delay={0.8}>
              <div className="text-center">
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.button
                      onClick={() => {
                        setActiveSection('projects')
                        document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-black text-white px-8 py-4 rounded-full font-medium transition-all duration-300 hover:bg-gray-800 shadow-lg hover:shadow-xl"
                    >
                      <span className="flex items-center justify-center gap-2">
                        Ver Projetos Relacionados
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </motion.button>
                    
                    <motion.button
              onClick={() => {
                setActiveSection('contact')
                document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
              }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="border-2 border-black text-black px-8 py-4 rounded-full font-medium transition-all duration-300 hover:bg-black hover:text-white shadow-lg hover:shadow-xl"
                    >
                      <span className="flex items-center justify-center gap-2">
                        Solicitar Orçamento
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </span>
                    </motion.button>
                    
                    <motion.button
                      onClick={() => {
                        setActiveSection('skills')
                        document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gray-100 text-gray-700 px-8 py-4 rounded-full font-medium transition-all duration-300 hover:bg-gray-200 shadow-lg hover:shadow-xl"
            >
                      <span className="flex items-center justify-center gap-2">
                        Conhecer Tecnologias
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </span>
                    </motion.button>
          </div>
                </div>
              </ScrollReveal>

              {/* Spacing before footer */}
              <div className="mt-20 mb-8"></div>
          </motion.div>
          )}
        </AnimatePresence>

        {/* Skills Section */}
        <AnimatePresence>
          {activeSection === 'skills' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden"
            >
              <Skills />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Projects Section */}
        <AnimatePresence>
          {activeSection === 'projects' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden"
            >
              <Projects />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contact Section */}
        <AnimatePresence>
          {activeSection === 'contact' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden"
            >
              <Contact />
        </motion.div>
          )}
        </AnimatePresence>

        {/* Service Modal */}
        {isModalOpen && selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={closeServiceModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-3xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                      {selectedService.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-black">{selectedService.title}</h3>
                      <p className="text-gray-600">{selectedService.priceRange} • {selectedService.estimatedTime}</p>
                    </div>
                  </div>
                  <button
                    onClick={closeServiceModal}
                    className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-8">
                {/* Description */}
                <div>
                  <h4 className="text-lg font-bold text-black mb-3">Sobre o Serviço</h4>
                  <p className="text-gray-600 leading-relaxed">{selectedService.detailedDescription}</p>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-lg font-bold text-black mb-3">Tecnologias Utilizadas</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedService.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Differentials */}
                <div>
                  <h4 className="text-lg font-bold text-black mb-3">Diferenciais</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedService.differentials.map((diff, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{diff}</span>
                      </div>
                    ))}
                  </div>
                </div>


                {/* Guarantees */}
                {selectedService.guarantees && (
                  <div>
                    <h4 className="text-lg font-bold text-black mb-3">Garantias</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {selectedService.guarantees.map((guarantee, index) => (
                      <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                        <span className="text-green-500 font-bold">{guarantee.icon}</span>
                        <span className="text-sm text-gray-700">{guarantee.text}</span>
                      </div>
                      ))}
                    </div>
                  </div>
                )}


                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => {
                      setActiveSection('contact')
                      closeServiceModal()
                    }}
                    className="bg-black text-white px-8 py-4 rounded-full font-medium transition-all duration-300 hover:bg-gray-800 shadow-lg hover:shadow-xl"
                  >
                    Solicitar Orçamento
                  </button>
                  <button
                    onClick={() => {
                      setActiveSection('projects')
                      closeServiceModal()
                    }}
                    className="border-2 border-black text-black px-8 py-4 rounded-full font-medium transition-all duration-300 hover:bg-black hover:text-white shadow-lg hover:shadow-xl"
                  >
                    Ver Projetos Relacionados
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default About