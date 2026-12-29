window.PRISMA_STORAGE_KEY = 'prisma_escolar_state_v1';

window.PRISMA_DEFAULT_STATE = {
  site: {
    name: 'PRISMA',
    slogan: 'Vá ainda mais longe',
    heroKicker: 'REFORÇO ESCOLAR & PREPARATÓRIO PARA VESTIBULARES',
    heroTitle: 'Domine Exatas e Biologia. Vá ainda mais longe.',
    heroDesc:
      'Acompanhamento personalizado em Matemática, Geometria, Ciências e Biologia para estudantes do Ensino Fundamental II (6º ao 9º ano), Ensino Médio (1ª à 3ª série) e Vestibulares. Planos por mensalidade ou hora-aula com agendamento direto pelo site.',
    emblemQuote: '"Estratégia de xadrez aplicada aos estudos: cada movimento conta para a sua aprovação."',
    emblemPhoto: 'assets/logo-red.jpg',
    monitorsLead: 'Monitores universitários da UESB dedicados ao reforço escolar, listas de exercícios e preparação para vestibulares.',
    whatsapp: '5577999999999',
    adminPin: 'prisma2026'
  },
  disciplines: [
    {
      id: 'disc-mat',
      name: 'Matemática',
      monitor: 'Davi Moura',
      desc: 'Explicações, revisão escolar e resolução de listas de exercícios.',
      modality: 'Presencial ou Online',
      hasGeo: false
    },
    {
      id: 'disc-mat-geo',
      name: 'Matemática + Geometria',
      monitor: 'Davi Moura',
      desc: 'Acompanhamento completo de Matemática com acréscimo de Geometria (+30% na mensalidade).',
      modality: 'Presencial ou Online',
      hasGeo: true
    },
    {
      id: 'disc-bio',
      name: 'Ciências e Biologia (EAD)',
      monitor: 'Gustavo Paulo',
      desc: 'Aulas 100% online para reforço escolar e preparação para vestibulares.',
      modality: 'Exclusivamente Online (EAD)',
      hasGeo: false
    }
  ],
  horarios: ['08:00', '09:00', '10:00', '14:00', '15:00', '16:00', '17:00', '19:00 (Online)'],
  pix: {
    tipo: 'Telefone',
    chave: '(77) 99999-9999',
    titular: 'Davi Moura — Projeto Prisma'
  },
  pricing: {
    horaAula: 20,
    geoPct: 30,
    fund3m: 70,
    fundPos: 100,
    em3m: 150,
    emPos: 195,
    vest3m: 150,
    vestPos: 195
  },
  adminProfiles: [
    {
      id: 'adm-davi',
      name: 'Davi Moura',
      role: 'Monitor de Matemática e Geometria',
      username: 'davi',
      pin: 'davi2026'
    },
    {
      id: 'adm-gustavo',
      name: 'Gustavo Paulo',
      role: 'Monitor de Ciências e Biologia',
      username: 'gustavo',
      pin: 'gustavo2026'
    }
  ],
  monitors: [
    {
      id: 'mon-davi',
      name: 'Davi Moura',
      age: 21,
      role: 'Matemática e Geometria',
      photo: 'assets/davi-moura.jpg',
      bio: 'Licenciando em Matemática com enfoque em Informática pela Universidade Estadual do Sudoeste da Bahia (UESB), 21 anos e monitor de Matemática e Geometria.'
    },
    {
      id: 'mon-gustavo',
      name: 'Gustavo Paulo',
      age: 21,
      role: 'Ciências e Biologia (EAD)',
      photo: 'assets/gustavo-paulo.jpg',
      bio: 'Licenciando em Ciências Biológicas pela Universidade Estadual do Sudoeste da Bahia (UESB), 21 anos e monitor de Biologia para reforço escolar e vestibulares.'
    }
  ],
  contents: [
    {
      id: 'c1',
      title: 'Operações Fundamentais, Frações e Decimais',
      tipo: 'Apostila',
      disciplina: 'Matemática',
      serie: '6º Ano (Fund. II)',
      desc: 'Revisão completa das quatro operações, frações equivalentes, números decimais e problemas contextualizados.',
      link: ''
    },
    {
      id: 'c2',
      title: 'Polígonos, Perímetro e Área de Figuras Planas',
      tipo: 'Atividade',
      disciplina: 'Geometria',
      serie: '6º Ano (Fund. II)',
      desc: 'Lista guiada com desenhos e exercícios práticos sobre triângulos, quadrados e retângulos.',
      link: ''
    },
    {
      id: 'c3',
      title: 'Números Inteiros, Equações do 1º Grau e Razão',
      tipo: 'Apostila',
      disciplina: 'Matemática',
      serie: '7º Ano (Fund. II)',
      desc: 'Guia prático de regras de sinais, equações simples e proporção direta e inversa.',
      link: ''
    },
    {
      id: 'c4',
      title: 'Sistemas de Equações e Produtos Notáveis',
      tipo: 'Atividade',
      disciplina: 'Matemática',
      serie: '8º Ano (Fund. II)',
      desc: 'Exercícios passo a passo sobre álgebra básica, fatoração e resolução de sistemas lineares.',
      link: ''
    },
    {
      id: 'c5',
      title: 'Teorema de Pitágoras e Semelhança de Triângulos',
      tipo: 'Apostila',
      disciplina: 'Geometria',
      serie: '9º Ano (Fund. II)',
      desc: 'Relações métricas no triângulo retângulo, teorema de Tales e aplicações em provas.',
      link: ''
    },
    {
      id: 'c6',
      title: 'Introdução à Química, Física e Genética Básica',
      tipo: 'Livro',
      disciplina: 'Ciências',
      serie: '9º Ano (Fund. II)',
      desc: 'Material de transição do Fundamental II para o Ensino Médio com mapas conceituais.',
      link: ''
    },
    {
      id: 'c7',
      title: 'Funções Afim, Quadrática e Exponencial',
      tipo: 'Apostila',
      disciplina: 'Matemática',
      serie: '1ª Série (Ensino Médio)',
      desc: 'Estudo de gráficos, vértice da parábola, raízes e modelagem matemática.',
      link: ''
    },
    {
      id: 'c8',
      title: 'Citologia, Organelas e Metabolismo Energético',
      tipo: 'Apostila',
      disciplina: 'Biologia',
      serie: '1ª Série (Ensino Médio)',
      desc: 'Células procariontes e eucariontes, respiração celular, fotossíntese e divisão celular.',
      link: ''
    },
    {
      id: 'c9',
      title: 'Trigonometria no Ciclo e Geometria Espacial',
      tipo: 'Atividade',
      disciplina: 'Geometria',
      serie: '2ª Série (Ensino Médio)',
      desc: 'Seno, cosseno, tangente, prismas, cilindros, pirâmides e cálculo de volumes.',
      link: ''
    },
    {
      id: 'c10',
      title: 'Genética Mendeliana, Biotecnologia e Evolução',
      tipo: 'Livro',
      disciplina: 'Biologia',
      serie: '3ª Série (Ensino Médio)',
      desc: 'Primeira e segunda leis de Mendel, heredogramas, PCR, transgênicos e seleção natural.',
      link: ''
    },
    {
      id: 'c11',
      title: 'Caderno ENEM & Vestibulares — Matemática + Geometria',
      tipo: 'Livro',
      disciplina: 'Matemática',
      serie: 'Vestibular & Cursinho',
      desc: 'Coletânea de questões comentadas de vestibulares (UESB, ENEM, FUVEST) com foco em resolução rápida.',
      link: ''
    },
    {
      id: 'c12',
      title: 'Revisão Intensiva de Ecologia e Fisiologia Humana',
      tipo: 'Apostila',
      disciplina: 'Biologia',
      serie: 'Vestibular & Cursinho',
      desc: 'Ciclos biogeoquímicos, relações ecológicas e sistemas do corpo humano cobrados em vestibulares.',
      link: ''
    }
  ],
  students: [],
  attendance: [],
  payments: []
};

window.loadPrismaState = function () {
  try {
    const raw = localStorage.getItem(window.PRISMA_STORAGE_KEY);
    if (!raw) return structuredClone(window.PRISMA_DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(window.PRISMA_DEFAULT_STATE),
      ...parsed,
      site: { ...window.PRISMA_DEFAULT_STATE.site, ...(parsed.site || {}) },
      pix: { ...window.PRISMA_DEFAULT_STATE.pix, ...(parsed.pix || {}) },
      pricing: { ...window.PRISMA_DEFAULT_STATE.pricing, ...(parsed.pricing || {}) },
      adminProfiles: Array.isArray(parsed.adminProfiles) && parsed.adminProfiles.length
        ? parsed.adminProfiles
        : structuredClone(window.PRISMA_DEFAULT_STATE.adminProfiles)
    };
  } catch (e) {
    return structuredClone(window.PRISMA_DEFAULT_STATE);
  }
};

window.savePrismaState = function (state) {
  localStorage.setItem(window.PRISMA_STORAGE_KEY, JSON.stringify(state));
};
