export const portfolioData = {
  name: "Fabiano Tederiche",
  title: "Analista de Dados & Desenvolvedor",
  badge: "5+ anos de experiência",
  description: "Especializado em automação de processos, engenharia de dados e desenvolvimento de soluções internas. Atuação autônoma em todo o ciclo de projetos: da identificação de problemas à entrega de ferramentas robustas em Python, VBA e Node.js.",
  
  contact: {
    email: "fabiano_tederiche1@hotmail.com",
    phone: "(11) 98379-3564",
    github: "github.com/tederiche",
    location: "Diadema – São Paulo, SP"
  },
  
  experience: [
    {
      title: "Analista de Dados",
      company: "MEGA",
      period: "Dez 2023 – Presente",
      location: "Diadema, SP",
      achievements: [
        "Desenvolvimento de scripts em Python e VBA para automação de processos administrativos, jurídicos e operacionais",
        "Criação de pipelines de dados (ETL) para coleta, limpeza, normalização e consolidação de informações de múltiplas fontes",
        "Automação de web scraping processando mais de 50 mil registros mensais",
        "Implementação de soluções com concorrência e paralelismo para otimização de tarefas intensivas",
        "Redução do tempo de geração de relatórios críticos de 1 dia para menos de 1 hora"
      ]
    },
    {
      title: "Professor / Coordenador Pedagógico",
      company: "LOGUS",
      period: "Set 2021 – 2023",
      location: "Diadema, SP",
      achievements: [
        "Ministrou aulas de informática do básico ao avançado, lógica de programação e pacote Office",
        "Coordenou planejamento curricular, desenvolvimento de material didático e suporte técnico",
        "Desenvolveu habilidades de comunicação clara, gestão de tempo e resolução de problemas"
      ]
    },
    {
      title: "Professor de Programação e Tecnologia",
      company: "EVOLUTIME",
      period: "Ago 2020 – Abr 2021",
      location: "Diadema, SP",
      achievements: [
        "Lecionou disciplinas de programação de jogos, hardware e fundamentos de desenvolvimento web",
        "Apoiou rotinas administrativas e projetos educacionais"
      ]
    }
  ],
  
  projects: [
    {
      name: "Sistema de Automação de Contratos",
      tech: ["VBA", "Word", "Excel"],
      description: "Macro para Word/Excel que gera automaticamente contratos e procurações personalizados, eliminando erros manuais e padronizando documentos."
    },
    {
      name: "Pipeline de Conversão JSON → Excel",
      tech: ["Node.js", "Stream", "JSON"],
      description: "Ferramenta que processa milhões de registros via streaming, convertendo estruturas aninhadas e lidando com limites do Excel."
    },
    {
      name: "Motor de Consulta Massiva em MongoDB",
      tech: ["Node.js", "MongoDB", "Performance"],
      description: "Aplicação para cruzar milhares de identificadores contra coleções de um banco, consolidando resultados de forma estruturada."
    },
    {
      name: "Processamento Inteligente de Arquivos",
      tech: ["Python", "Tkinter", "Multiprocessing"],
      description: "Aplicativo com interface gráfica que localiza, classifica e extrai arquivos usando processamento paralelo, indexação e cache."
    }
  ],
  
  skills: {
    languages: ["Python", "VBA", "Node.js", "SQL", "JavaScript"],
    databases: ["MySQL", "SQLite", "MongoDB", "ETL/ELT"],
    tools: ["Git", "Linux", "Docker", "Azure", "Excel Avançado"],
    methodologies: ["Scrum", "Web Scraping", "Processamento em Larga Escala"]
  },
  
  education: [
    {
      degree: "Tecnólogo em Internet das Coisas (IoT)",
      institution: "Universidade Metropolitana (EAD)",
      year: "Concluído em 2025"
    },
    {
      degree: "Análise e Desenvolvimento de Sistemas",
      institution: "Universidade Estácio de Sá",
      year: "3º semestre – 2018 (incompleto)"
    }
  ],
  
  courses: [
    "Python 3 Para Iniciantes – Udemy (2016 – 40h)"
  ]
};