import OncoScreenImg from "../assets/OncoScreen.jpg";
import RememberFlashImg from "../assets/RememberFlash.png";
import RememberFlashIconImg from "../assets/RememberFlash_icon.png";
import RememberFlashScreen1 from "../assets/RememberFlash_screen1.jpg";
import RememberFlashScreen2 from "../assets/RememberFlash_screen2.jpg";
import RememberFlashScreen3 from "../assets/RememberFlash_screen3.jpg";
import PedidosConectadosImg from "../assets/PedidosConectados.png";
import AquagestorImg from "../assets/Aquagestor.png";

export interface TechStackItem {
  name: string;
  category: "Frontend" | "Backend" | "Database" | "DevOps / Tools" | "Mobile" | "AI / ML";
  reason: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "ai" | "mobile" | "saas" | "ecommerce" | "web";
  categoryLabel: string;
  status: "Em Produção" | "Concluído" | "Disponível Online" | "Disponível na Loja" | "Em Finalização";
  year: string;
  client?: string;
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
  primary?: boolean;
  appIcon?: string;
  coverImage: string;
  galleryImages: string[];
  tags: string[];
  oneLiner: string;
  desafio: {
    contexto: string;
    dores: string[];
    objetivoPrincipal: string;
  };
  solucao: {
    visaoGeral: string;
    principaisRecursos: string[];
    fluxosChave: string[];
    resultadosEsperados: string;
  };
  arquitetura: {
    resumo: string;
    stack: TechStackItem[];
    destaquesTecnicos: string[];
  };
}

export const projectsData: Project[] = [
  {
    id: "oncoscreen",
    title: "OncoScreen.AI (OralCare-Vision CDSS)",
    subtitle: "Sistema Multimodal de Apoio à Decisão Clínica para Triagem Precoce de Câncer de Cabeça e Pescoço — 100% Local em CPU",
    category: "ai",
    categoryLabel: "IA Multimodal • HealthTech (CDSS)",
    status: "Concluído",
    year: "2025",
    client: "Saúde Digital & Oncologia",
    repoUrl: "https://github.com/Joao-Vitor-Marques-Braga/oncoscreen",
    featured: true,
    primary: true,
    coverImage: OncoScreenImg,
    galleryImages: [OncoScreenImg],
    tags: ["Python", "FastAPI", "PyTorch", "ConvNeXt-Tiny", "Grad-CAM", "Ollama (Qwen 3B)", "React", "TypeScript"],
    oneLiner: "CDSS multimodal rodando 100% localmente em CPU (LGPD) com visão computacional ConvNeXt-Tiny, explicabilidade Grad-CAM, Guardrails clínicos e SLM local Qwen 2.5 3B.",
    desafio: {
      contexto: "A triagem precoce de lesões na cavidade oral (HNSCC) na atenção primária enfrenta escassez de especialistas em Estomatologia, além de barreiras severas de privacidade clínica (LGPD) e infraestrutura: clínicas e postos de saúde não dispõem de GPUs dedicadas nem podem enviar fotos clínicas de pacientes para APIs externas na nuvem.",
      dores: [
        "Risco de falsos-negativos perigosos quando modelos de visão operam isoladamente sem cruzar fatores da anamnese e a regra SUS de persistência superior a 14 dias.",
        "Modelos de Deep Learning 'caixa-preta' sem explicabilidade visual geram desconfiança médica e sofrem com reflexos de esmalte dentário em fotografias intraorais.",
        "Dependência de APIs de IA pagas em nuvem inviabiliza a privacidade LGPD e a operação em locais com conectividade restrita."
      ],
      objetivoPrincipal: "Arquitetar um sistema clínico multimodal (Visão Computacional + Anamnese Estruturada + SLM Local) executável 100% em CPU comum, unindo rigor científico (estilo PubMed/NCBI), explicabilidade Grad-CAM e guardrails determinísticos de segurança diagnóstica."
    },
    solucao: {
      visaoGeral: "O OncoScreen.AI conecta um pipeline multimodal de 4 estágios em Clean Architecture: uma CNN ConvNeXt-Tiny treinada no Colab (90,62% de acurácia e 0,9601 ROC-AUC) analisa a imagem intraoral gerando mapas de calor Grad-CAM com máscara HSV anti-reflexo; um motor determinístico de Guardrails cruza a visão com 16 fatores da anamnese; uma SLM Qwen 2.5 3B (fine-tuning QLoRA quantizado em GGUF Q4_K_M) via Ollama redige o parecer clínico sanitizado; e o frontend React gera relatórios médicos vetoriais em PDF no navegador.",
      principaisRecursos: [
        "Grad-CAM Interativo (Original, Heatmap e Overlay com slider de opacidade 0–100%), máscara HSV de supressão dentária e identificação automática do Quadrante Anatômico.",
        "Motor de Guardrails Clínicos Determinísticos (ClinicalGuardrailsService) com 16 fatores ponderados, proteção contra falso-negativo (Regra SUS > 14 dias) e filtro de falso-positivo visual.",
        "SLM Local via Ollama (Qwen 2.5 3B Instruct QLoRA em GGUF Q4_K_M) com sanitização determinística que bloqueia condutas indevidas e direciona corretamente para Estomatologia e biópsia.",
        "Controle de acesso RBAC (Médico e Paciente), busca/cadastro por CPF mascarado (***.XXX.XXX-**), dashboard de métricas clínicas e exportação de relatório PDF 100% client-side (jsPDF).",
        "Treinamento reproduzível em Google Colab (GPU T4) com Test-Time Augmentation (TTA), Unsloth 4-bit NF4 e fallback clínico resiliente quando o Ollama está offline."
      ],
      fluxosChave: [
        "Foto Intraoral + Anamnese (16 itens) -> ConvNeXt-Tiny + Grad-CAM (HSV) -> Guardrails Clínicos (Visão × Clínica) -> Parecer SLM Local (Qwen 2.5 3B) -> Relatório PDF & Histórico RBAC."
      ],
      resultadosEsperados: "90,62% de acurácia, 0,9056 de Macro F1-Score e 0,9601 de ROC-AUC na validação do modelo de visão, operando integralmente offline em CPU com conformidade LGPD e rastreabilidade visual para o profissional de saúde."
    },
    arquitetura: {
      resumo: "Backend em Clean Architecture pura (Domain, Application, Infrastructure e Presentation) com FastAPI, PyTorch CPU e Ollama, integrado a um Frontend Feature-Based em React 18, TypeScript Strict e testes automatizados com Pytest e Vitest.",
      stack: [
        {
          name: "PyTorch (ConvNeXt-Tiny) & OpenCV Grad-CAM",
          category: "AI / ML",
          reason: "Classificação de imagens intraorais (300×300, limiar 0.55) otimizada para CPU com hooks de gradientes para explicabilidade visual e supressão HSV de reflexos dentários."
        },
        {
          name: "Ollama & Qwen 2.5 3B (QLoRA / GGUF Q4_K_M)",
          category: "AI / ML",
          reason: "Fine-tuning via Unsloth em formato ChatML quantizado para execução local leve em CPU, gerando pareceres clínicos estruturados em PT-BR sem enviar dados à nuvem."
        },
        {
          name: "Python, FastAPI & Clean Architecture",
          category: "Backend",
          reason: "Isolamento estrito do domínio clínico (ClinicalGuardrailsService, Value Objects de CPF e Risco), API assíncrona tipada com Pydantic v2, JWT/Bcrypt, RBAC e SQLite Async."
        },
        {
          name: "React 18, TypeScript Strict, TanStack Query & jsPDF",
          category: "Frontend",
          reason: "Interface clínica sóbria inspirada no PubMed/NCBI com visualizador Grad-CAM em tempo real, validação Zod, geração de PDF vetorial no cliente e testes com Vitest."
        }
      ],
      destaquesTecnicos: [
        "Pipeline 100% local CPU-first (sem GPU dedicada e sem custos de API externa), assegurando privacidade de dados sensíveis sob a LGPD.",
        "Auto-detecção de pesos .pth com remoção de prefixo backbone. e retrocompatibilidade entre ConvNeXt-Tiny e EfficientNet-B0.",
        "Cobertura de testes ponta a ponta validando regras de domínio clínico (Pytest) e schemas Zod/RBAC no frontend (Vitest + Testing Library)."
      ]
    }
  },
  {
    id: "rememberflash",
    title: "RememberFlash: Concursos & IA",
    subtitle: "Ecossistema Inteligente de Estudos com Flashcards SRS, Tutor IA e OCR de Redações Manuscritas",
    category: "mobile",
    categoryLabel: "Mobile • EdTech & IA",
    status: "Disponível na Loja",
    year: "2024",
    client: "EdTech & Concursos",
    featured: true,
    appIcon: RememberFlashIconImg,
    coverImage: RememberFlashImg,
    galleryImages: [
      RememberFlashScreen1,
      RememberFlashScreen2,
      RememberFlashScreen3
    ],
    tags: ["Kotlin", "Jetpack Compose", "Gemini IA", "Full IA OCR", "PostgreSQL", "Offline-First"],
    oneLiner: "App móvel com repetição espaçada (SRS/SM-2), tutor pedagógico com Google Gemini e avaliação de redações manuscritas por visão computacional Full IA.",
    desafio: {
      contexto: "Candidatos a concursos públicos e exames de alto rendimento enfrentam uma perda de retenção de até 70% na curva do esquecimento, além da ausência de correção ágil e imparcial para redações escritas à mão em folhas de prova.",
      dores: [
        "Revisão desordenada e esquecimento precoce de leis, súmulas e disciplinas densas.",
        "Dificuldade de tirar dúvidas pontuais e contextualizadas durante madrugadas ou fins de semana.",
        "Correções de redações discursivas demoradas, caras e sem critério objetivo alinhado às bancas (FGV, Cebraspe, FCC)."
      ],
      objetivoPrincipal: "Construir um app Android nativo de alto desempenho que combine a ciência cognitiva de repetição espaçada com inteligência artificial multimodal em tempo real."
    },
    solucao: {
      visaoGeral: "O RememberFlash integra repetição espaçada automatizada via algoritmo SuperMemo-2 (SM-2) com uma suíte de inteligência artificial. O estudante fotografa sua redação manuscrita e o app realiza a leitura óptica neural do texto diretamente na folha, avaliando competências conforme as bancas examinadoras, acompanhado por um tutor pedagógico alimentado pelo Google Gemini.",
      principaisRecursos: [
        "Repetição Espaçada Inteligente (SRS / SM-2) que agenda revisões antes do esquecimento.",
        "Tutor Pedagógico 24/7 integrado com a API do Google Gemini para elucidação de jurisprudências e teoria.",
        "Correção de Redação com Visão Computacional & Full IA, analisando coesão, gramática e estrutura discursiva.",
        "Leitor e extrator automático de editais em PDF para organização de metas diárias.",
        "Simulados customizados com cronômetro realista e métricas de acertos por disciplina."
      ],
      fluxosChave: [
        "Foto da redação manuscrita -> Pipeline Full IA (OCR Neural) -> Análise de competências com Gemini -> Devolutiva detalhada com pontos de melhoria e nota."
      ],
      resultadosEsperados: "Aumento de até 3x na retenção de memória de longo prazo e redução de 80% no tempo de feedback de redações discursivas."
    },
    arquitetura: {
      resumo: "Arquitetura moderna nativa Android em Kotlin com Jetpack Compose, seguindo princípios estritos de Clean Architecture, MVVM e sincronização offline-first com PostgreSQL.",
      stack: [
        {
          name: "Kotlin & Jetpack Compose",
          category: "Mobile",
          reason: "UI declarativa reativa de altíssimo desempenho, fluidez visual de 120Hz e menor consumo de bateria."
        },
        {
          name: "Google Gemini API",
          category: "AI / ML",
          reason: "Raciocínio avançado e compreensão semântica profunda para atuar como tutor pedagógico e corretor de bancas examinadoras."
        },
        {
          name: "Visão Computacional & Full IA (OCR Neural + LLM)",
          category: "AI / ML",
          reason: "Pipeline Full IA de ponta a ponta: modelos neurais de visão computacional para decodificação óptica de manuscritos na folha de resposta combinados com raciocínio multimodal do Google Gemini para avaliação analítica por competências de bancas examinadoras."
        },
        {
          name: "PostgreSQL & Room Database (Offline-First)",
          category: "Database",
          reason: "Arquitetura offline-first resiliente: persistência local de alta velocidade no Room (SQLite) permitindo estudo contínuo sem sinal de internet, sincronizado em segundo plano com banco relacional PostgreSQL na nuvem."
        }
      ],
      destaquesTecnicos: [
        "Implementação matemática do algoritmo SuperMemo-2 com pesos dinâmicos de dificuldade.",
        "Pipeline de compressão e pré-processamento de imagem antes do reconhecimento óptico.",
        "Camada de cache inteligente para respostas de IA minimizando consumo de tokens e latência."
      ]
    }
  },
  {
    id: "pedidos-conectados",
    title: "Pedidos Conectados",
    subtitle: "Sistema Inteligente de Gestão de Pedidos e Monitoramento em Tempo Real",
    category: "saas",
    categoryLabel: "SaaS & Gestão",
    status: "Disponível Online",
    year: "2024",
    client: "Comércio e Distribuição",
    liveUrl: "https://pedidosconectados.com/",
    featured: true,
    coverImage: PedidosConectadosImg,
    galleryImages: [PedidosConectadosImg],
    tags: ["React", "TypeScript", "Tailwind CSS", "Firebase", "Realtime Sync"],
    oneLiner: "Solução completa para centralizar, rastrear e acelerar o ciclo de vendas e entrega de pedidos corporativos.",
    desafio: {
      contexto: "Empresas com múltiplos pontos de contato e pedidos descentralizados sofriam com perda de informações, lentidão no status de entrega e falta de visibilidade em tempo real para equipe e clientes.",
      dores: [
        "Pedidos registrados manualmente em planilhas sujeitas a erros de digitação.",
        "Falta de controle imediato sobre o status de preparo, faturamento e entrega.",
        "Dificuldade de sincronização de múltiplos operadores simultaneamente."
      ],
      objetivoPrincipal: "Construir um dashboard de pedidos responsivo, instantâneo e à prova de falhas para operação ágil e escalável."
    },
    solucao: {
      visaoGeral: "Desenvolveu-se uma plataforma web progressiva com interface ergonômica voltada à alta produtividade operacional. A sincronização de dados ocorre de forma reativa, permitindo que alterações de status reflitam instantaneamente na tela de todos os operadores conectados.",
      principaisRecursos: [
        "Painel Kanban interativo para visualização rápida dos estágios de cada pedido.",
        "Filtragem instantânea por cliente, data, valor e status logístico.",
        "Notificações sonoras e visuais para novos pedidos recebidos.",
        "Layout mobile-first para acompanhamento por motoristas e gerentes em movimento."
      ],
      fluxosChave: [
        "Recepção do pedido -> Triagem automática de itens -> Atualização de status em tempo real -> Finalização e métricas diárias."
      ],
      resultadosEsperados: "Redução de mais de 60% no tempo de conferência de pedidos e eliminação de duplicidades na expedição."
    },
    arquitetura: {
      resumo: "Arquitetura orientada a componentes desacoplados com gerenciamento de estado otimizado para renderizações seletivas e alta taxa de atualização.",
      stack: [
        {
          name: "React 18 & TypeScript",
          category: "Frontend",
          reason: "Tipagem estrita para segurança nos modelos de dados de pedidos e renderização eficiente do ciclo de vida dos componentes."
        },
        {
          name: "Tailwind CSS",
          category: "Frontend",
          reason: "Criação ágil de um design system consistente com paleta profissional e excelente suporte a estados responsivos."
        },
        {
          name: "Firebase Realtime / Firestore",
          category: "Backend",
          reason: "Capacidade de ouvir mutações de dados via WebSockets nativos com persistência em nuvem de baixa latência."
        },
        {
          name: "Vite",
          category: "DevOps / Tools",
          reason: "Tempo de carregamento ultrarrápido (HMR instantâneo) e bundle de produção altamente otimizado."
        }
      ],
      destaquesTecnicos: [
        "Otimização de re-renders através de useMemo e useCallback em listagens extensas.",
        "Arquitetura de formulários controlados com validação preventiva de entradas.",
        "Persistência de filtros de busca no estado local para agilizar consultas repetitivas."
      ]
    }
  },
  {
    id: "aquagestor",
    title: "Aquagestor",
    subtitle: "MicroSaaS de Gestão Operacional para Lava Jatos e Estética Automotiva",
    category: "saas",
    categoryLabel: "MicroSaaS & Operações",
    status: "Em Produção",
    year: "2024",
    client: "Setor Automotivo",
    liveUrl: "https://aquagestor-rho.vercel.app/",
    featured: true,
    coverImage: AquagestorImg,
    galleryImages: [AquagestorImg],
    tags: ["React", "Node.js", "Electron", "SQLite", "Firebase"],
    oneLiner: "Plataforma especializada para controle de fluxo de veículos, ordens de serviço e fidelização de clientes.",
    desafio: {
      contexto: "O setor de estética automotiva opera frequentemente com anotações em papel ou sistemas legados complexos, gerando perda de histórico de manutenções de veículos e baixo índice de retorno dos clientes.",
      dores: [
        "Falta de controle sobre quais veículos estão no pátio e qual serviço está sendo executado.",
        "Sem histórico de serviços por placa do veículo para pós-venda preventivo.",
        "Falta de relatórios claros de faturamento diário e desempenho por colaborador."
      ],
      objetivoPrincipal: "Oferecer um software direto ao ponto, rápido para o operador de pista e robusto para o proprietário gerenciar faturamento e fidelidade."
    },
    solucao: {
      visaoGeral: "Desenvolvido como uma aplicação híbrida (Web & Desktop via Electron), o Aquagestor permite registrar a entrada do veículo em menos de 15 segundos através da placa, selecionar o pacote de serviços e notificar o cliente via WhatsApp com link de status.",
      principaisRecursos: [
        "Busca e pré-preenchimento por histórico de placa e modelo do veículo.",
        "Checklist visual de entrada para vistoria de avarias e fotos do veículo.",
        "Emissão de ordem de serviço digital e integração de mensagem direta de WhatsApp.",
        "Módulo financeiro com controle de entradas, custos operacionais e comissões."
      ],
      fluxosChave: [
        "Check-in do veículo -> Checklist com marcação de avarias -> Execução do serviço -> Envio de alerta automático ao cliente -> Check-out com registro de pagamento."
      ],
      resultadosEsperados: "Aumento de 35% na taxa de fidelização através do histórico veicular e redução de conflitos sobre avarias prévias."
    },
    arquitetura: {
      resumo: "Arquitetura multiplataforma pensada para operar com tolerância a instabilidade de rede em locais operacionais com SQLite local e sincronização em nuvem.",
      stack: [
        {
          name: "React & TypeScript",
          category: "Frontend",
          reason: "Interface modular com formulários fluidos e design system adaptado para uso em tablets e telas touch de pista."
        },
        {
          name: "Electron",
          category: "DevOps / Tools",
          reason: "Permite encapsular a aplicação para execução desktop nativa com acesso a impressoras térmicas de cupom fiscal/recibo."
        },
        {
          name: "Node.js & Express",
          category: "Backend",
          reason: "Serviços leves de API para orquestração de regras de negócio e cálculo de comissões."
        },
        {
          name: "SQLite & Firebase",
          category: "Database",
          reason: "SQLite para alta velocidade de escrita local no estabelecimento com redundância assíncrona no Firebase."
        }
      ],
      destaquesTecnicos: [
        "Modo offline-first resiliente para não parar a operação em quedas de internet.",
        "Impressão direta em impressoras térmicas ESC/POS sem necessidade de diálogo de impressão do navegador.",
        "Componentes reutilizáveis de checklist com marcação por coordenadas em SVG."
      ]
    }
  }
];

export interface SolutionCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  accentColor: string;
  badgeBg: string;
  features: string[];
}

export const solutionsCategories: SolutionCategory[] = [
  {
    id: "ai-systems",
    title: "IA Multimodal, Visão & SLMs Locais",
    description: "Desenvolvimento de pipelines de IA aplicados a problemas reais com PyTorch, Grad-CAM, fine-tuning QLoRA e modelos locais via Ollama sob conformidade LGPD.",
    iconName: "Zap",
    accentColor: "text-amber-800 dark:text-amber-300",
    badgeBg: "bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-800",
    features: ["Visão Computacional & Grad-CAM", "SLMs locais em CPU (Ollama / GGUF)", "Guardrails determinísticos & LGPD"]
  },
  {
    id: "mobile-apps",
    title: "Aplicações Mobile com IA & Kotlin",
    description: "Aplicativos móveis nativos e híbridos de alta performance com Jetpack Compose, IA multimodal e arquitetura offline-first escalável.",
    iconName: "Smartphone",
    accentColor: "text-amber-800 dark:text-amber-300",
    badgeBg: "bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-800",
    features: ["UI nativa fluida a 120Hz", "Inteligência Artificial & OCR Neural", "Arquitetura offline-first com Room/Postgres"]
  },
  {
    id: "microsaas",
    title: "MicroSaaS & Plataformas de Gestão",
    description: "Sistemas completos para automação de negócios: controle de fluxo, ordens de serviço, painéis clínicos/operacionais e sincronização em tempo real.",
    iconName: "Gauge",
    accentColor: "text-amber-800 dark:text-amber-300",
    badgeBg: "bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-800",
    features: ["Tempo real (WebSockets / Firebase)", "Clean Architecture (FastAPI / Node)", "Relatórios PDF & RBAC seguro"]
  },
  {
    id: "web-apps",
    title: "Web Apps & SPAs de Alta Performance",
    description: "Aplicações web modernas, reativas e responsivas desenvolvidas com React e TypeScript para aceleração de processos críticos.",
    iconName: "Layout",
    accentColor: "text-amber-800 dark:text-amber-300",
    badgeBg: "bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-800",
    features: ["Renderização ultrarrápida", "Arquitetura Feature-Based limpa", "Integração com APIs RESTful"]
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design & Design Systems",
    description: "Criação de interfaces elegantes no Figma e implementação pixel-perfect com atenção meticulosa a espaçamentos, contraste e usabilidade.",
    iconName: "Palette",
    accentColor: "text-amber-800 dark:text-amber-300",
    badgeBg: "bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-800",
    features: ["Figma to Code rigoroso", "Acessibilidade & Ergonomia", "Design Systems reutilizáveis"]
  },
  {
    id: "ecommerce-catalog",
    title: "Sistemas de Pedidos & Conversão",
    description: "Fluxos de pedidos, catálogos e canais de atendimento pensados para eliminar fricção e acelerar a operação comercial.",
    iconName: "ShoppingBag",
    accentColor: "text-amber-800 dark:text-amber-300",
    badgeBg: "bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-800",
    features: ["Geração instantânea de pedidos", "Métricas em tempo real", "Experiência mobile impecável"]
  }
];
