import type {
  CulturalEvent,
  DestinationItem,
  ExperienceItem,
  ExtraService,
  PackageItem,
  TeamMember,
} from '../types/famba';

export const IMAGES = {
  bay: '/src/assets/images/hero_inhambane_bay_1797856889198.jpg',
  tofo: '/src/assets/images/dest_tofo_beach_1797856890477.jpg',
  city: '/src/assets/images/exp_historic_city_1797856890595.jpg',
  festival: '/src/assets/images/exp_cultural_festival_1797856892534.jpg',
  mangrove: '/src/assets/images/exp_ecotourism_mangrove_1797856891677.jpg',
  conservation: '/src/assets/images/exp_nature_conservation_1797856893183.jpg',
} as const;

export const COMPANY = {
  name: 'Famba Tours',
  legalName: 'Famba Tours E,I',
  subtitle: 'Tourism and Culture Agency',
  agencyLabel: 'Agência de Cultura e Turismo',
  logo: '/assets/famba_logo.jpg',
  slogan: 'Uma Nova forma de Explorar, Transformar e Impactar as Comunidades Locais',
  sloganFull:
    'Famba Tours é Uma Nova forma de Explorar, Transformar e Impactar as Comunidades Locais',
  quemSomos:
    'Uma empresa moçambicana de turismo e cultura, que oferece experiências autênticas naturais e culturais em Moçambique.',
  founded: '2024',
  location: 'Cidade de Inhambane no Bairro da Liberdade',
  hours: 'Todos dias da semana, de segunda a domingo e nos feriados.',
  phonePrimary: '863112123',
  phonePrimaryFormatted: '863112123',
  phoneSecondary: '848564061',
  phoneSecondaryFormatted: '848564061',
  whatsappNumber: '258863112123',
  emailPrimary: 'fambatoursinfo@gmail.com',
  emailAlt: 'fambatours@gmail.com',
  emailDirector: 'domingosete@gmail.com',
  facebook: 'FambaTours',
  instagram: '@FambaTours',
  youtube: 'FambaTours',
  executiveSummaryIntro:
    'A Famba Tours pretende solucionar a falta de itinerários turísticos e guias de turismo profissionais qualificados e certificados para mostrarem a Cidade de Inhambane, bem como os monumentos e locais históricos e culturais, com a finalidade de dinamizar o turismo em Moçambique, através das actividades de animação turística.',
  executiveSummaryPartners:
    'A Famba Tours busca estabelecer uma ligação entre os interesses dos turistas e dos seus parceiros — agências de viagens, operadores turísticos e unidades de conservação — possibilitando aos turistas usufruírem dos atractivos disponíveis através das actividades dos itinerários propostos pela Famba Tours.',
  historyText:
    'A Famba Tours surge no mercado turístico nacional formalmente em 2024, para responder à falta de guias de turismo especializados e qualificados para a promoção, divulgação e rentabilização do património cultural de Inhambane e Moçambique. Agência de Cultura e Turismo localizada na Cidade de Inhambane no Bairro da Liberdade.',
  competitiveAdvantage:
    'Pessoal treinado e capacitado com conhecimentos científicos e histórico-culturais para responder às necessidades dos turistas e do público em geral: profissionais de informação turística, guias de turismo e animadores turísticos capacitados e qualificados, que possam executar os serviços fornecidos pela Famba Tours.',
  productsIntro:
    'A Famba Tours está vocacionada na prestação de serviços e no planeamento, organização e execução de pacotes turísticos com atractivos turísticos naturais como em praias, rios, lagos, montanhas, florestas e áreas de conservação. E visitas guiadas e interpretativas dos locais de interesse históricos e culturais em Moçambique.',
  productsClosing:
    'A Famba Tours é uma pequena empresa dedicada no fornecimento de pacotes turísticos naturais, históricos e culturais existentes em Moçambique, através de itinerários turísticos ligados ao património natural, histórico e cultural em Moçambique.',
  visionText:
    'Tornar-se uma marca de referência na oferta de pacotes turísticos com atractivos naturais e culturais bem como no fornecimento de serviços de Guias de Turismo e interpretação do património natural e cultural, abrangendo 15% da demanda turística da Província de Inhambane a médio e longo prazo.',
  missionText:
    'Prestar serviços de guia de turismo de excelência visando a satisfação dos clientes através da diferenciação e diversificação das actividades recreativas e de lazer, tendo sempre como objectivo gerar experiências agradáveis e memoráveis que causem satisfação e superação das expectativas dos clientes.',
  generalObjective:
    'Elaborar e implementar pacotes e itinerários turísticos nos destinos da Província de Inhambane tendo como finalidade a promoção e divulgação das áreas de conservação, praias, monumentos, sítios históricos e a cultura de Moçambique.',
};

export const SOLUTIONS_LIST: string[] = [
  'Oferecer actividades de animação turística que dinamizam a rotina dos turistas através de um conjunto de itinerários turísticos, que visam apresentar os monumentos históricos e culturais de Moçambique.',
  'Promover excursões em Unidades de Conservação da Província de Inhambane de forma particular e em Moçambique em geral, tornando-as mais apetecíveis e atractivas para a prática do turismo garantindo a sua sustentabilidade económica.',
  'Promover o turismo cultural, através da criação de itinerários que possam atrair os turistas e visitantes a participarem nos eventos culturais locais como o Festival Nsaho, Festival do Tofo, Festival da Sura, Exposição Wagaya entre outros.',
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'cidade-inhambane',
    index: '01',
    name: 'Cidade de Inhambane',
    region: 'Bairro da Liberdade',
    shortDescription:
      'Monumentos e locais históricos e culturais com itinerários turísticos e guias qualificados e certificados.',
    description:
      'Localizada na Cidade de Inhambane no Bairro da Liberdade, a Famba Tours apresenta itinerários turísticos e visitas guiadas interpretativas para mostrar os monumentos e locais históricos e culturais da cidade.',
    highlights: [
      'City tour',
      'Monumentos e locais históricos e culturais',
      'Guias de turismo em cidades e bairros',
    ],
    image: IMAGES.city,
    imageAlt: 'Arquitectura histórica na Cidade de Inhambane',
  },
  {
    id: 'provincia-inhambane',
    index: '02',
    name: 'Província de Inhambane',
    region: 'Moçambique',
    shortDescription:
      'Promoção e divulgação das áreas de conservação, praias, monumentos, sítios históricos e cultura.',
    description:
      'Elaboração e implementação de pacotes e itinerários turísticos nos destinos da Província de Inhambane, incluindo a participação em eventos culturais locais como o Festival Nsaho, Festival do Tofo, Festival da Sura e Exposição Wagaya.',
    highlights: [
      'Praias, monumentos e sítios históricos',
      'Eventos culturais locais',
      'Património natural e histórico-cultural',
    ],
    image: IMAGES.tofo,
    imageAlt: 'Praia e costa natural da Província de Inhambane',
  },
  {
    id: 'unidades-conservacao',
    index: '03',
    name: 'Unidades de Conservação',
    region: 'Província de Inhambane e Moçambique',
    shortDescription:
      'Excursões em Unidades de Conservação tornando-as mais atractivas para a prática do turismo sustentável.',
    description:
      'A Famba Tours promove excursões em Unidades de Conservação da Província de Inhambane de forma particular e em Moçambique em geral, bem como serviços de guias de turismo e divulgação de serviços oferecidos em unidades de conservação.',
    highlights: [
      'Excursões em Unidades de Conservação',
      'Serviços de Guias de Turismo',
      'Promoção e divulgação de serviços turísticos',
    ],
    image: IMAGES.conservation,
    imageAlt: 'Paisagem natural em unidade de conservação',
  },
  {
    id: 'mocambique',
    index: '04',
    name: 'Moçambique',
    region: 'Atractivos naturais, históricos e culturais',
    shortDescription:
      'Praias, rios, lagos, montanhas, florestas e áreas de conservação em todo o país.',
    description:
      'Pacotes e itinerários turísticos para turistas e visitantes nacionais e internacionais, abrangendo atractivos naturais, históricos e culturais em Moçambique.',
    highlights: [
      'Praias, rios, lagos, montanhas e florestas',
      'Zonas rurais e outros destinos turísticos',
      'Património natural, histórico e cultural',
    ],
    image: IMAGES.mangrove,
    imageAlt: 'Paisagem natural de rios e floresta em Moçambique',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'city-tour-interpretativo',
    index: '01',
    title: 'City tour',
    category: 'Itinerários históricos e culturais',
    shortDescription:
      'Visitas guiadas e interpretativas dos monumentos e locais históricos e culturais da Cidade de Inhambane.',
    description:
      'Actividades de animação turística e itinerários turísticos que visam apresentar a Cidade de Inhambane, bem como os monumentos e locais históricos e culturais.',
    destinationId: 'cidade-inhambane',
    destinationLabel: 'Cidade de Inhambane',
    priceLabel: 'Sob consulta',
    image: IMAGES.city,
    imageAlt: 'Visitas guiadas na Cidade de Inhambane',
    highlights: [
      'Guias de turismo profissionais qualificados e certificados',
      'Interpretação do património natural e histórico-cultural',
      'Actividades de animação turística',
    ],
  },
  {
    id: 'visitas-guiadas-interpretativas',
    index: '02',
    title: 'Visitas guiadas interpretativas',
    category: 'Património natural e cultural',
    shortDescription:
      'Visitas guiadas interpretativas do património natural e cultural em Moçambique.',
    description:
      'Visitas guiadas e interpretativas dos locais de interesse históricos e culturais, conduzidas por pessoal treinado e capacitado com conhecimentos científicos e histórico-culturais.',
    destinationId: 'provincia-inhambane',
    destinationLabel: 'Província de Inhambane',
    priceLabel: 'Sob consulta',
    image: IMAGES.bay,
    imageAlt: 'Costa natural e património em Moçambique',
    highlights: [
      'Profissionais de informação turística',
      'Guias de turismo e intérpretes',
      'Locais de interesse históricos e culturais',
    ],
  },
  {
    id: 'ecoturismo',
    index: '03',
    title: 'Ecoturismo',
    category: 'Atractivos naturais',
    shortDescription:
      'Caminhadas, camping em rios, lagos e riachos, escalar montanhas, visitas a miradouros e paisagens.',
    description:
      'Pacotes turísticos com atractivos turísticos naturais como em praias, rios, lagos, montanhas, florestas e áreas de conservação.',
    destinationId: 'mocambique',
    destinationLabel: 'Moçambique',
    priceLabel: 'Sob consulta',
    image: IMAGES.mangrove,
    imageAlt: 'Ecoturismo em rios, lagos e florestas em Moçambique',
    highlights: [
      'Caminhadas',
      'Camping em rios, lagos e riachos',
      'Escalar montanhas, visitas a miradouros e paisagens',
    ],
  },
  {
    id: 'excursoes-unidades-conservacao',
    index: '04',
    title: 'Excursões em Unidades de Conservação',
    category: 'Unidades de Conservação',
    shortDescription:
      'Excursões em Unidades de Conservação da Província de Inhambane e em Moçambique em geral.',
    description:
      'Promoção de excursões em Unidades de Conservação da Província de Inhambane de forma particular e em Moçambique em geral, garantindo a sua sustentabilidade económica.',
    destinationId: 'unidades-conservacao',
    destinationLabel: 'Unidades de Conservação',
    priceLabel: 'Sob consulta',
    image: IMAGES.conservation,
    imageAlt: 'Unidade de conservação em Moçambique',
    highlights: [
      'Áreas de conservação',
      'Serviços de Guias de Turismo',
      'Sustentabilidade económica do turismo',
    ],
  },
  {
    id: 'turismo-cultural-eventos',
    index: '05',
    title: 'Turismo cultural e eventos locais',
    category: 'Turismo cultural',
    shortDescription:
      'Itinerários para participação em eventos culturais locais: Festival Nsaho, Festival do Tofo, Festival da Sura e Exposição Wagaya.',
    description:
      'Planificação, organização e execução de eventos culturais, e gestão e fornecimento de serviços artísticos de grupos culturais tradicionais moçambicanos.',
    destinationId: 'provincia-inhambane',
    destinationLabel: 'Província de Inhambane',
    priceLabel: 'Sob consulta',
    image: IMAGES.festival,
    imageAlt: 'Evento cultural tradicional em Moçambique',
    highlights: [
      'Festival Nsaho',
      'Festival do Tofo',
      'Festival da Sura',
      'Exposição Wagaya',
    ],
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'itinerarios-cidade-inhambane',
    index: '01',
    name: 'Itinerários na Cidade de Inhambane',
    subtitle: 'Monumentos e locais históricos e culturais',
    description:
      'Itinerários turísticos conduzidos por guias de turismo qualificados e certificados para apresentar a Cidade de Inhambane, monumentos, sítios históricos e cultura.',
    activities: [
      'City tour',
      'Visitas guiadas interpretativas do património natural e cultural',
      'Actividades de animação turística',
    ],
    priceLabel: 'Sob consulta',
    destinationIds: ['cidade-inhambane'],
    image: IMAGES.city,
    imageAlt: 'Arquitectura histórica da Cidade de Inhambane',
  },
  {
    id: 'pacotes-atractivos-naturais',
    index: '02',
    name: 'Pacotes com Atractivos Naturais',
    subtitle: 'Praias, rios, lagos, montanhas, florestas e áreas de conservação',
    description:
      'Planificação, organização e execução de pacotes turísticos ligados aos atractivos turísticos naturais existentes na Província de Inhambane e em Moçambique.',
    activities: [
      'Ecoturismo: caminhadas e camping em rios, lagos e riachos',
      'Escalar montanhas, visitas a miradouros e paisagens',
      'Visitas guiadas interpretativas do património natural',
    ],
    priceLabel: 'Sob consulta',
    destinationIds: ['provincia-inhambane', 'mocambique'],
    image: IMAGES.tofo,
    imageAlt: 'Praia e paisagem natural em Moçambique',
  },
  {
    id: 'excursoes-unidades-conservacao',
    index: '03',
    name: 'Excursões em Unidades de Conservação',
    subtitle: 'Província de Inhambane e Moçambique em geral',
    description:
      'Excursões em Unidades de Conservação, tornando-as mais apetecíveis e atractivas para a prática do turismo e garantindo a sua sustentabilidade económica.',
    activities: [
      'Excursões em Unidades de Conservação',
      'Serviços de Guias de Turismo em unidades de conservação',
      'Interpretação do património natural',
    ],
    priceLabel: 'Sob consulta',
    destinationIds: ['unidades-conservacao'],
    image: IMAGES.conservation,
    imageAlt: 'Área de conservação em Moçambique',
  },
  {
    id: 'itinerarios-eventos-culturais',
    index: '04',
    name: 'Itinerários de Eventos Culturais Locais',
    subtitle: 'Festival Nsaho, Festival do Tofo, Festival da Sura e Exposição Wagaya',
    description:
      'Criação de itinerários turísticos para atrair turistas e visitantes a participarem nos eventos culturais locais da Província de Inhambane.',
    activities: [
      'Participação nos eventos culturais locais',
      'Planificação, organização e execução de eventos culturais',
      'Serviços artísticos de grupos culturais tradicionais moçambicanos',
    ],
    priceLabel: 'Sob consulta',
    destinationIds: ['provincia-inhambane'],
    image: IMAGES.festival,
    imageAlt: 'Evento cultural em Moçambique',
  },
];

export const CULTURAL_EVENTS: CulturalEvent[] = [
  {
    name: 'Festival Nsaho',
    location: 'Evento cultural local',
    description:
      'Itinerários criados para atrair turistas e visitantes a participarem no Festival Nsaho.',
  },
  {
    name: 'Festival do Tofo',
    location: 'Evento cultural local',
    description:
      'Itinerários criados para atrair turistas e visitantes a participarem no Festival do Tofo.',
  },
  {
    name: 'Festival da Sura',
    location: 'Evento cultural local',
    description:
      'Itinerários criados para atrair turistas e visitantes a participarem no Festival da Sura.',
  },
  {
    name: 'Exposição Wagaya',
    location: 'Evento cultural local',
    description:
      'Itinerários criados para atrair turistas e visitantes a participarem na Exposição Wagaya.',
  },
];

export const TEAM: TeamMember[] = [
  {
    name: 'Domingos Sete Chinguaro',
    role: 'Director Geral da Famba Tours',
    responsibilities: 'Gerir os recursos humanos da Famba Tours.',
    initials: 'DC',
  },
  {
    name: 'Juvêncio Manavela',
    role: 'Gestor de Marketing, Design e Gestão das Plataformas Digitais',
    responsibilities:
      'Desenvolver as ferramentas de marketing usados na Famba Tours e gerir as plataformas digitais usadas na empresa.',
    initials: 'JM',
  },
  {
    name: 'Hugo Mauro Da Cruz',
    role: 'Coordenador da Área de Serviços de Guias de Turismo, Planificação e Criação de Pacotes Turísticos',
    responsibilities:
      'Planificar e elaborar os pacotes turísticos a serem oferecidos aos turistas e visitantes. E ainda, coordenar as tarefas dos guias de turismo e intérpretes na execução dos pacotes turísticos oferecidos aos turistas pela Famba Tours.',
    initials: 'HC',
  },
];

export const EXTRA_SERVICES: ExtraService[] = [
  {
    index: '01',
    title: 'Consultoria, gestão turística e assistência turística',
    description: 'Consultoria, gestão turística e assistência turística.',
    image: IMAGES.city,
    imageAlt: 'Cidade de Inhambane',
  },
  {
    index: '02',
    title: 'Serviços de Guias de Turismo',
    description:
      'Em cidades, bairros, zonas rurais, unidades de conservação e outros destinos turísticos.',
    image: IMAGES.conservation,
    imageAlt: 'Unidade de conservação em Moçambique',
  },
  {
    index: '03',
    title: 'Reservas hoteleiras e restauração',
    description: 'Reservas hoteleiras e restauração.',
    image: IMAGES.tofo,
    imageAlt: 'Praia em Moçambique',
  },
  {
    index: '04',
    title: 'Transfer (autocarro, barco, avioneta entre outros)',
    description: 'Transfer (autocarro, barco, avioneta entre outros).',
    image: IMAGES.bay,
    imageAlt: 'Embarcação à vela em Moçambique',
  },
  {
    index: '05',
    title: 'Planificação, organização e execução de pacotes turísticos',
    description:
      'Pacotes turísticos com atractivos naturais em praias, rios, lagos, montanhas, florestas e áreas de conservação.',
    image: IMAGES.tofo,
    imageAlt: 'Atractivos naturais em Moçambique',
  },
  {
    index: '06',
    title: 'Planificação, organização e execução de eventos culturais',
    description: 'Planificação, organização e execução de eventos culturais.',
    image: IMAGES.festival,
    imageAlt: 'Evento cultural em Moçambique',
  },
  {
    index: '07',
    title:
      'Gestão e fornecimento de serviços artísticos de grupos culturais tradicionais moçambicanos',
    description:
      'Gestão e fornecimento de serviços artísticos de grupos culturais tradicionais moçambicanos.',
    image: IMAGES.festival,
    imageAlt: 'Grupos culturais tradicionais moçambicanos',
  },
  {
    index: '08',
    title: 'Visitas guiadas interpretativas do património natural e cultural',
    description:
      'Visitas guiadas interpretativas do património natural e cultural.',
    image: IMAGES.mangrove,
    imageAlt: 'Património natural em Moçambique',
  },
  {
    index: '09',
    title: 'City tour',
    description: 'City tour.',
    image: IMAGES.city,
    imageAlt: 'Cidade de Inhambane',
  },
  {
    index: '10',
    title: 'Ecoturismo',
    description:
      'Caminhadas, camping em rios, lagos, riachos, escalar montanhas, visitas a miradouros e paisagens.',
    image: IMAGES.mangrove,
    imageAlt: 'Ecoturismo em rios, lagos e florestas',
  },
  {
    index: '11',
    title:
      'Promoção, divulgação e marketing de serviços turísticos',
    description:
      'Serviços turísticos oferecidos por diferentes operadores turísticos locais e em unidades de conservação em Moçambique.',
    image: IMAGES.bay,
    imageAlt: 'Costa de Moçambique',
  },
  {
    index: '12',
    title: 'Treinar e capacitar os Guias de Turismo',
    description: 'Treinar e capacitar os Guias de Turismo.',
    image: IMAGES.conservation,
    imageAlt: 'Área de conservação em Moçambique',
  },
  {
    index: '13',
    title: 'Assessoria turística',
    description: 'Assessoria turística.',
    image: IMAGES.city,
    imageAlt: 'Cidade de Inhambane',
  },
  {
    index: '14',
    title: 'Aluguer de todo tipo de equipamentos turísticos',
    description: 'Barcos, tendas, motobikes, entre outros.',
    image: IMAGES.bay,
    imageAlt: 'Embarcação em Moçambique',
  },
];

export const OBJECTIVES_LIST: string[] = [
  'Identificar os atractivos ou locais de interesse turístico existentes a nível da Província de Inhambane e em Moçambique no geral.',
  'Elaborar pacotes e itinerários turísticos para os turistas/visitantes nacionais e internacionais, promovendo a exploração dos atractivos e locais de interesse turístico do país.',
  'Executar os pacotes e itinerários turísticos dos atractivos e locais turísticos da Província de Inhambane e do país no geral.',
  'Enriquecer as experiências dos turistas que visitam a Província de Inhambane através dos pacotes e itinerários turísticos a serem oferecidos.',
  'Criar postos de empregos directos e indirectos para os jovens da Cidade de Inhambane através da implementação dos pacotes e itinerários turísticos.',
  'Elevar a imagem e qualidade dos serviços e produtos turísticos oferecidos aos turistas na Província de Inhambane.',
  'Promover, divulgar e dinamizar as actividades turísticas e culturais em Moçambique.',
  'Acompanhar e guiar os turistas e visitantes nas suas viagens em Moçambique.',
  'Interpretar o património natural e o histórico-cultural existente em Moçambique.',
  'Garantir que os turistas e os visitantes adquiram e ou enriqueçam as suas experiências quando visitam o nosso país.',
  'Conferir qualidade aos serviços turísticos de guia prestados aos turistas em Moçambique.',
];

export const BOOKING_EXTRAS_OPTIONS = [
  'Transfer (autocarro, barco, avioneta entre outros)',
  'Reservas hoteleiras e restauração',
  'Serviços de Guias de Turismo',
  'Aluguer de equipamentos turísticos (barcos, tendas, motobikes, entre outros)',
  'Serviços artísticos de grupos culturais tradicionais moçambicanos',
  'Assistência turística',
];

export const VALUES_LIST = [
  {
    index: '01',
    title: 'Rigor, segurança e conforto',
    description:
      'Servir com rigor e responsabilidades aos nossos turistas/visitantes garantindo segurança e conforto merecidos com vista a garantir a sua satisfação plena com os nossos produtos e serviços.',
  },
  {
    index: '02',
    title: 'Respeito pelas comunidades locais',
    description:
      'Respeitar as comunidades locais, assim como o meio ambiente em que vivem, sua cultura e história, hábitos e costumes.',
  },
  {
    index: '03',
    title: 'Explorar, transformar e impactar',
    description:
      'Explorar os recursos das comunidades, transformando e impactando positivamente as suas vidas.',
  },
];
