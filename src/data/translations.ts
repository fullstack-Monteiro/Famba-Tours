import type { Language } from '../context/LanguageContext';
import {
  BOOKING_EXTRAS_OPTIONS,
  COMPANY,
  CULTURAL_EVENTS,
  DESTINATIONS,
  EXPERIENCES,
  EXTRA_SERVICES,
  OBJECTIVES_LIST,
  PACKAGES,
  SOLUTIONS_LIST,
  TEAM,
  VALUES_LIST,
} from './fambaData';
import type {
  CulturalEvent,
  DestinationItem,
  ExperienceItem,
  ExtraService,
  PackageItem,
  ReviewCriterionKey,
  TeamMember,
} from '../types/famba';
import {
  BOOKING_EXTRAS_EXTRA,
  COMPANY_DE,
  COMPANY_ES,
  COMPANY_FR,
  CULTURAL_EVENTS_EXTRA,
  DESTINATIONS_EXTRA,
  EXTRA_SERVICES_EXTRA,
  OBJECTIVES_EXTRA,
  PACKAGES_EXTRA,
  REVIEW_CRITERIA_EXTRA,
  SCORE_LABELS_EXTRA,
  SOLUTIONS_EXTRA,
  TEAM_ROLES_EXTRA,
  UI_EXTRA,
  VALUES_EXTRA,
} from './translationsExtra';

export const COMPANY_EN: typeof COMPANY = {
  ...COMPANY,
  agencyLabel: 'Culture and Tourism Agency',
  slogan: 'A New way to Explore, Transform and Impact Local Communities',
  sloganFull:
    'Famba Tours is A New way to Explore, Transform and Impact Local Communities',
  quemSomos:
    'A Mozambican tourism and culture company offering authentic natural and cultural experiences in Mozambique.',
  location: 'Inhambane City, Bairro da Liberdade',
  hours: 'Every day of the week, Monday to Sunday and on public holidays.',
  executiveSummaryIntro:
    'Famba Tours aims to address the lack of tourist itineraries and qualified, certified professional tour guides to showcase Inhambane City as well as its historical and cultural monuments and sites, revitalizing tourism in Mozambique through tourist animation activities.',
  executiveSummaryPartners:
    'Famba Tours seeks to bridge the interests of tourists and its partners — travel agencies, tour operators and conservation areas — enabling tourists to enjoy available attractions through the itineraries proposed by Famba Tours.',
  historyText:
    'Famba Tours formally entered the national tourism market in 2024 to address the lack of specialized and qualified tour guides to promote, publicize and add value to the cultural heritage of Inhambane and Mozambique. A Culture and Tourism Agency located in Inhambane City, Bairro da Liberdade.',
  competitiveAdvantage:
    'Trained and qualified staff with scientific and historical-cultural knowledge to meet the needs of tourists and the general public: tourist information professionals, tour guides and trained tourist animators capable of delivering the services provided by Famba Tours.',
  productsIntro:
    'Famba Tours is dedicated to providing services and planning, organizing and executing tour packages featuring natural attractions such as beaches, rivers, lakes, mountains, forests and conservation areas, as well as guided and interpretive visits to historical and cultural sites in Mozambique.',
  productsClosing:
    'Famba Tours is a small company dedicated to providing natural, historical and cultural tour packages in Mozambique through itineraries connected to the natural, historical and cultural heritage of Mozambique.',
  visionText:
    'To become a benchmark brand in offering tour packages with natural and cultural attractions as well as tour guide services and interpretation of natural and cultural heritage, reaching 15% of the tourism demand of Inhambane Province in the medium and long term.',
  missionText:
    'To provide excellent tour guide services focused on customer satisfaction through the differentiation and diversification of recreational and leisure activities, always aiming to generate pleasant and memorable experiences that satisfy and exceed customer expectations.',
  generalObjective:
    'To develop and implement tour packages and itineraries in destinations across Inhambane Province with the purpose of promoting and publicizing conservation areas, beaches, monuments, historical sites and the culture of Mozambique.',
};

const SOLUTIONS_EN: string[] = [
  'Offer tourist animation activities that energize tourists’ routines through a set of itineraries showcasing the historical and cultural monuments of Mozambique.',
  'Promote excursions in Conservation Areas of Inhambane Province in particular and Mozambique in general, making them more appealing and attractive for tourism while ensuring their economic sustainability.',
  'Promote cultural tourism through the creation of itineraries that attract tourists and visitors to participate in local cultural events such as the Nsaho Festival, Tofo Festival, Sura Festival, Wagaya Exhibition and others.',
];

const OBJECTIVES_EN: string[] = [
  'Identify attractions or sites of tourist interest existing in Inhambane Province and Mozambique in general.',
  'Develop tour packages and itineraries for national and international tourists/visitors, promoting the exploration of the country’s attractions and sites of tourist interest.',
  'Execute tour packages and itineraries covering attractions and tourist sites in Inhambane Province and the country in general.',
  'Enrich the experiences of tourists visiting Inhambane Province through the tour packages and itineraries offered.',
  'Create direct and indirect jobs for young people in Inhambane City through the implementation of tour packages and itineraries.',
  'Elevate the image and quality of tourism services and products offered to tourists in Inhambane Province.',
  'Promote, publicize and energize tourism and cultural activities in Mozambique.',
  'Accompany and guide tourists and visitors on their travels in Mozambique.',
  'Interpret the existing natural and historical-cultural heritage of Mozambique.',
  'Ensure that tourists and visitors gain and/or enrich their experiences when visiting our country.',
  'Ensure quality in the tour guiding services provided to tourists in Mozambique.',
];

const VALUES_EN = [
  {
    index: '01',
    title: 'Rigour, safety and comfort',
    description:
      'Serve our tourists/visitors with rigour and responsibility, ensuring well-deserved safety and comfort to achieve full satisfaction with our products and services.',
  },
  {
    index: '02',
    title: 'Respect for local communities',
    description:
      'Respect local communities, as well as the environment in which they live, their culture and history, habits and customs.',
  },
  {
    index: '03',
    title: 'Explore, transform and impact',
    description:
      'Explore community resources, transforming and positively impacting their lives.',
  },
];

const BOOKING_EXTRAS_EN = [
  'Transfer (bus, boat, light aircraft, among others)',
  'Hotel and restaurant reservations',
  'Tour Guide Services',
  'Rental of tourism equipment (boats, tents, motorbikes, among others)',
  'Artistic services from traditional Mozambican cultural groups',
  'Tourist assistance',
];

const EXTRA_SERVICES_EN: Record<string, { title: string; description: string; imageAlt: string }> = {
  '01': {
    title: 'Consultancy, tourism management and tourist assistance',
    description: 'Consultancy, tourism management and tourist assistance.',
    imageAlt: 'Inhambane City',
  },
  '02': {
    title: 'Tour Guide Services',
    description:
      'In cities, neighbourhoods, rural areas, conservation areas and other tourist destinations.',
    imageAlt: 'Conservation area in Mozambique',
  },
  '03': {
    title: 'Hotel and restaurant reservations',
    description: 'Hotel and restaurant reservations.',
    imageAlt: 'Beach in Mozambique',
  },
  '04': {
    title: 'Transfer (bus, boat, light aircraft, among others)',
    description: 'Transfer (bus, boat, light aircraft, among others).',
    imageAlt: 'Sailing boat in Mozambique',
  },
  '05': {
    title: 'Planning, organization and execution of tour packages',
    description:
      'Tour packages featuring natural attractions such as beaches, rivers, lakes, mountains, forests and conservation areas.',
    imageAlt: 'Natural attractions in Mozambique',
  },
  '06': {
    title: 'Planning, organization and execution of cultural events',
    description: 'Planning, organization and execution of cultural events.',
    imageAlt: 'Cultural event in Mozambique',
  },
  '07': {
    title:
      'Management and provision of artistic services from traditional Mozambican cultural groups',
    description:
      'Management and provision of artistic services from traditional Mozambican cultural groups.',
    imageAlt: 'Traditional Mozambican cultural groups',
  },
  '08': {
    title: 'Guided interpretive visits of natural and cultural heritage',
    description: 'Guided interpretive visits of natural and cultural heritage.',
    imageAlt: 'Natural heritage in Mozambique',
  },
  '09': {
    title: 'City tour',
    description: 'City tour.',
    imageAlt: 'Inhambane City',
  },
  '10': {
    title: 'Ecotourism',
    description:
      'Hiking, camping by rivers, lakes and streams, mountain climbing, visits to viewpoints and landscapes.',
    imageAlt: 'Ecotourism in rivers, lakes and forests',
  },
  '11': {
    title: 'Promotion, publicity and marketing of tourism services',
    description:
      'Tourism services offered by different local tour operators and in conservation areas in Mozambique.',
    imageAlt: 'Mozambique coast',
  },
  '12': {
    title: 'Training and capacity building of Tour Guides',
    description: 'Training and capacity building of Tour Guides.',
    imageAlt: 'Conservation area in Mozambique',
  },
  '13': {
    title: 'Tourism advisory',
    description: 'Tourism advisory.',
    imageAlt: 'Inhambane City',
  },
  '14': {
    title: 'Rental of all types of tourism equipment',
    description: 'Boats, tents, motorbikes, among others.',
    imageAlt: 'Boat in Mozambique',
  },
};

const PACKAGES_EN: Record<
  string,
  { name: string; subtitle: string; description: string; activities: string[]; priceLabel: string; imageAlt: string }
> = {
  'itinerarios-cidade-inhambane': {
    name: 'Inhambane City Itineraries',
    subtitle: 'Monuments and historical and cultural sites',
    description:
      'Tourist itineraries led by qualified and certified tour guides to showcase Inhambane City, its monuments, historical sites and culture.',
    activities: [
      'City tour',
      'Guided interpretive visits of natural and cultural heritage',
      'Tourist animation activities',
    ],
    priceLabel: 'On request',
    imageAlt: 'Historical architecture in Inhambane City',
  },
  'pacotes-atractivos-naturais': {
    name: 'Natural Attractions Packages',
    subtitle: 'Beaches, rivers, lakes, mountains, forests and conservation areas',
    description:
      'Planning, organization and execution of tour packages linked to the natural tourist attractions in Inhambane Province and Mozambique.',
    activities: [
      'Ecotourism: hiking and camping by rivers, lakes and streams',
      'Mountain climbing, visits to viewpoints and landscapes',
      'Guided interpretive visits of natural heritage',
    ],
    priceLabel: 'On request',
    imageAlt: 'Beach and natural landscape in Mozambique',
  },
  'excursoes-unidades-conservacao': {
    name: 'Conservation Area Excursions',
    subtitle: 'Inhambane Province and Mozambique in general',
    description:
      'Excursions in Conservation Areas, making them more appealing and attractive for tourism while ensuring their economic sustainability.',
    activities: [
      'Excursions in Conservation Areas',
      'Tour Guide Services in conservation areas',
      'Interpretation of natural heritage',
    ],
    priceLabel: 'On request',
    imageAlt: 'Conservation area in Mozambique',
  },
  'itinerarios-eventos-culturais': {
    name: 'Local Cultural Events Itineraries',
    subtitle: 'Nsaho Festival, Tofo Festival, Sura Festival and Wagaya Exhibition',
    description:
      'Creation of tourist itineraries to attract tourists and visitors to take part in the local cultural events of Inhambane Province.',
    activities: [
      'Participation in local cultural events',
      'Planning, organization and execution of cultural events',
      'Artistic services from traditional Mozambican cultural groups',
    ],
    priceLabel: 'On request',
    imageAlt: 'Cultural event in Mozambique',
  },
};

const EXPERIENCES_EN: Record<
  string,
  {
    title: string;
    category: string;
    shortDescription: string;
    description: string;
    destinationLabel: string;
    priceLabel: string;
    highlights: string[];
    imageAlt: string;
  }
> = {
  'city-tour-interpretativo': {
    title: 'City tour',
    category: 'Historical and cultural itineraries',
    shortDescription:
      'Guided and interpretive visits to the monuments and historical and cultural sites of Inhambane City.',
    description:
      'Tourist animation activities and itineraries aimed at presenting Inhambane City as well as its historical and cultural monuments and sites.',
    destinationLabel: 'Inhambane City',
    priceLabel: 'On request',
    highlights: [
      'Qualified and certified professional tour guides',
      'Interpretation of natural and historical-cultural heritage',
      'Tourist animation activities',
    ],
    imageAlt: 'Guided visits in Inhambane City',
  },
  'visitas-guiadas-interpretativas': {
    title: 'Guided interpretive visits',
    category: 'Natural and cultural heritage',
    shortDescription:
      'Guided interpretive visits of natural and cultural heritage in Mozambique.',
    description:
      'Guided and interpretive visits to historical and cultural sites led by trained and qualified staff with scientific and historical-cultural knowledge.',
    destinationLabel: 'Inhambane Province',
    priceLabel: 'On request',
    highlights: [
      'Tourist information professionals',
      'Tour guides and interpreters',
      'Sites of historical and cultural interest',
    ],
    imageAlt: 'Natural coast and heritage in Mozambique',
  },
  ecoturismo: {
    title: 'Ecotourism',
    category: 'Natural attractions',
    shortDescription:
      'Hiking, camping by rivers, lakes and streams, mountain climbing, visits to viewpoints and landscapes.',
    description:
      'Tour packages featuring natural attractions such as beaches, rivers, lakes, mountains, forests and conservation areas.',
    destinationLabel: 'Mozambique',
    priceLabel: 'On request',
    highlights: [
      'Hiking',
      'Camping by rivers, lakes and streams',
      'Mountain climbing, visits to viewpoints and landscapes',
    ],
    imageAlt: 'Ecotourism in rivers, lakes and forests in Mozambique',
  },
  'excursoes-unidades-conservacao': {
    title: 'Conservation Area Excursions',
    category: 'Conservation Areas',
    shortDescription:
      'Excursions in Conservation Areas of Inhambane Province and Mozambique in general.',
    description:
      'Promotion of excursions in Conservation Areas of Inhambane Province in particular and Mozambique in general, ensuring their economic sustainability.',
    destinationLabel: 'Conservation Areas',
    priceLabel: 'On request',
    highlights: [
      'Conservation areas',
      'Tour Guide Services',
      'Economic sustainability of tourism',
    ],
    imageAlt: 'Conservation area in Mozambique',
  },
  'turismo-cultural-eventos': {
    title: 'Cultural tourism and local events',
    category: 'Cultural tourism',
    shortDescription:
      'Itineraries to participate in local cultural events: Nsaho Festival, Tofo Festival, Sura Festival and Wagaya Exhibition.',
    description:
      'Planning, organization and execution of cultural events, and management and provision of artistic services from traditional Mozambican cultural groups.',
    destinationLabel: 'Inhambane Province',
    priceLabel: 'On request',
    highlights: [
      'Nsaho Festival',
      'Tofo Festival',
      'Sura Festival',
      'Wagaya Exhibition',
    ],
    imageAlt: 'Traditional cultural event in Mozambique',
  },
};

const DESTINATIONS_EN: Record<string, { name: string; region: string }> = {
  'cidade-inhambane': { name: 'Inhambane City', region: 'Bairro da Liberdade' },
  'provincia-inhambane': { name: 'Inhambane Province', region: 'Mozambique' },
  'unidades-conservacao': {
    name: 'Conservation Areas',
    region: 'Inhambane Province and Mozambique',
  },
  mocambique: {
    name: 'Mozambique',
    region: 'Natural, historical and cultural attractions',
  },
};

const CULTURAL_EVENTS_EN: Record<string, { location: string; description: string }> = {
  'Festival Nsaho': {
    location: 'Local cultural event',
    description:
      'Itineraries created to attract tourists and visitors to take part in the Nsaho Festival.',
  },
  'Festival do Tofo': {
    location: 'Local cultural event',
    description:
      'Itineraries created to attract tourists and visitors to take part in the Tofo Festival.',
  },
  'Festival da Sura': {
    location: 'Local cultural event',
    description:
      'Itineraries created to attract tourists and visitors to take part in the Sura Festival.',
  },
  'Exposição Wagaya': {
    location: 'Local cultural event',
    description:
      'Itineraries created to attract tourists and visitors to take part in the Wagaya Exhibition.',
  },
};

const TEAM_ROLES_EN: Record<string, string> = {
  'Domingos Sete Chinguaro': 'Managing Director of Famba Tours',
  'Juvêncio Manavela': 'Marketing, Design and Digital Platforms Manager',
  'Hugo Mauro Da Cruz':
    'Coordinator of Tour Guide Services, Planning and Creation of Tour Packages',
};

export function getLocalizedCompany(lang: Language) {
  switch (lang) {
    case 'en':
      return COMPANY_EN;
    case 'fr':
      return COMPANY_FR;
    case 'es':
      return COMPANY_ES;
    case 'de':
      return COMPANY_DE;
    default:
      return COMPANY;
  }
}

export function getLocalizedSolutions(lang: Language): string[] {
  if (lang === 'pt') return SOLUTIONS_LIST;
  if (lang === 'en') return SOLUTIONS_EN;
  return SOLUTIONS_EXTRA[lang];
}

export function getLocalizedObjectives(lang: Language): string[] {
  if (lang === 'pt') return OBJECTIVES_LIST;
  if (lang === 'en') return OBJECTIVES_EN;
  return OBJECTIVES_EXTRA[lang];
}

export function getLocalizedValues(lang: Language) {
  if (lang === 'pt') return VALUES_LIST;
  if (lang === 'en') return VALUES_EN;
  return VALUES_EXTRA[lang];
}

export function getLocalizedBookingExtras(lang: Language): string[] {
  if (lang === 'pt') return BOOKING_EXTRAS_OPTIONS;
  if (lang === 'en') return BOOKING_EXTRAS_EN;
  return BOOKING_EXTRAS_EXTRA[lang];
}

export function getLocalizedExtraServices(lang: Language): ExtraService[] {
  if (lang === 'pt') return EXTRA_SERVICES;
  const map = lang === 'en' ? EXTRA_SERVICES_EN : EXTRA_SERVICES_EXTRA[lang];
  return EXTRA_SERVICES.map((srv) => {
    const tr = map[srv.index];
    return tr ? { ...srv, ...tr } : srv;
  });
}

export function getLocalizedPackages(lang: Language): PackageItem[] {
  if (lang === 'pt') return PACKAGES;
  const map = lang === 'en' ? PACKAGES_EN : PACKAGES_EXTRA[lang];
  return PACKAGES.map((pkg) => {
    const tr = map[pkg.id as keyof typeof map];
    return tr ? { ...pkg, ...tr } : pkg;
  });
}

export function getLocalizedExperiences(lang: Language): ExperienceItem[] {
  if (lang === 'pt') return EXPERIENCES;
  return EXPERIENCES.map((exp) => {
    const tr = EXPERIENCES_EN[exp.id];
    return tr ? { ...exp, ...tr } : exp;
  });
}

export function getLocalizedDestinations(lang: Language): DestinationItem[] {
  if (lang === 'pt') return DESTINATIONS;
  const map = lang === 'en' ? DESTINATIONS_EN : DESTINATIONS_EXTRA[lang];
  return DESTINATIONS.map((dest) => {
    const tr = map[dest.id as keyof typeof map];
    return tr ? { ...dest, ...tr } : dest;
  });
}

export function getLocalizedCulturalEvents(lang: Language): CulturalEvent[] {
  if (lang === 'pt') return CULTURAL_EVENTS;
  const map = lang === 'en' ? CULTURAL_EVENTS_EN : CULTURAL_EVENTS_EXTRA[lang];
  return CULTURAL_EVENTS.map((ev) => {
    const tr = map[ev.name as keyof typeof map];
    return tr ? { ...ev, ...tr } : ev;
  });
}

export function getLocalizedTeam(lang: Language): TeamMember[] {
  if (lang === 'pt') return TEAM;
  const map = lang === 'en' ? TEAM_ROLES_EN : TEAM_ROLES_EXTRA[lang];
  return TEAM.map((member) => ({
    ...member,
    role: map[member.name as keyof typeof map] ?? member.role,
  }));
}

export const REVIEW_CRITERIA_I18N: Record<
  Language,
  Record<ReviewCriterionKey, { shortLabel: string; question: string }>
> = {
  pt: {
    atendimento: {
      shortLabel: 'Atendimento',
      question: 'Como avalia o atendimento?',
    },
    guia: { shortLabel: 'Guia', question: 'Como avalia o guia?' },
    transporte: {
      shortLabel: 'Transporte',
      question: 'Como avalia o transporte?',
    },
    actividade: {
      shortLabel: 'Actividade',
      question: 'Como avalia a actividade?',
    },
    expectativas: {
      shortLabel: 'Expectativas',
      question: 'A experiência correspondeu às suas expectativas?',
    },
    qualidadePreco: {
      shortLabel: 'Qualidade / Preço',
      question: 'Como avalia a relação qualidade/preço?',
    },
  },
  en: {
    atendimento: {
      shortLabel: 'Service',
      question: 'How do you rate the service?',
    },
    guia: { shortLabel: 'Guide', question: 'How do you rate the guide?' },
    transporte: {
      shortLabel: 'Transport',
      question: 'How do you rate the transport?',
    },
    actividade: {
      shortLabel: 'Activity',
      question: 'How do you rate the activity?',
    },
    expectativas: {
      shortLabel: 'Expectations',
      question: 'Did the experience meet your expectations?',
    },
    qualidadePreco: {
      shortLabel: 'Value for money',
      question: 'How do you rate the value for money?',
    },
  },
  ...REVIEW_CRITERIA_EXTRA,
};

export const SCORE_LABELS_I18N: Record<Language, Record<number, string>> = {
  pt: {
    1: 'Muito fraco',
    2: 'Fraco',
    3: 'Satisfatório',
    4: 'Muito bom',
    5: 'Excelente',
  },
  en: {
    1: 'Very poor',
    2: 'Poor',
    3: 'Fair',
    4: 'Very good',
    5: 'Excellent',
  },
  ...SCORE_LABELS_EXTRA,
};

export const UI = {
  pt: {
    nav: {
      inicio: 'Início',
      experiencias: 'Serviços e Produtos',
      pacotes: 'Pacotes',
      sobre: 'Sobre nós',
      contactos: 'Contactos',
      reservar: 'Reservar agora',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      language: 'Idioma',
    },
    footer: {
      navigation: 'Navegação',
      packagesLink: 'Pacotes turísticos',
      reviewLink: 'Avaliar experiência',
      contactHeading: 'Informações de Contacto',
      whatsappGreeting:
        'Olá Famba Tours! Gostaria de obter informações sobre os produtos e serviços.',
    },
    home: {
      heroLine1: 'Uma Nova forma de Explorar,',
      heroLine2: 'Transformar e Impactar as Comunidades Locais',
      trust1: 'Guias de turismo qualificados e certificados',
      trust2: 'Todos dias da semana e nos feriados',
      servicesEyebrow: 'Produtos e Serviços Oferecidos',
      servicesTitle: 'Serviços e Produtos da Famba Tours',
      viewAll14: 'Ver todos os 14 serviços',
      packagesEyebrow: 'Pacotes e Itinerários Turísticos',
      packagesTitle: 'Património natural, histórico e cultural',
      viewPackages: 'Ver pacotes',
      cultureEyebrow: 'Turismo cultural',
      cultureTitle: 'Eventos culturais locais',
      teamEyebrow: 'Quem somos',
      teamTitle: 'Equipa da Famba Tours',
      teamLink: 'Histórico, missão e visão',
      hoursLabel: 'Horários de funcionamento:',
      requestQuote: 'Solicitar orçamento',
      onRequest: 'Sob consulta',
      request: 'Solicitar',
      seeMore: 'Ver mais',
      rate: 'Avaliar',
      country: 'Moçambique',
      whatsappAria: 'Falar com a Famba Tours no WhatsApp',
      whatsappFloatGreeting: 'Olá Famba Tours! Gostaria de falar com a equipa.',
    },
    catalog: {
      servicesHeading: 'Produtos e Serviços Oferecidos',
      packagesHeading: 'Pacotes e Itinerários Turísticos',
      notFound: 'Conteúdo não encontrado.',
      back: 'Voltar',
      highlights: 'Destaques',
      activities: 'Actividades dos itinerários',
      infoLabel: 'Informações',
      bookNow: 'Efectuar reserva',
      requestQuote: 'Solicitar orçamento',
      ratePackage: 'Avaliar este pacote',
      rateService: 'Avaliar este serviço',
      packageCategory: 'Pacotes e itinerários turísticos',
    },
    about: {
      eyebrow: 'Nosso Lema / Slogan',
      whoWeAre: 'Quem somos',
      historyTitle: 'Histórico da Famba Tours',
      competitiveTitle: 'Vantagens competitivas de escolher os nossos serviços',
      execSummaryEyebrow: 'Sumário Executivo',
      solutionsTitle: 'Soluções apresentadas ao mercado',
      missionEyebrow: '01 · Missão',
      missionTitle: 'Missão',
      visionEyebrow: '02 · Visão',
      visionTitle: 'Visão',
      valuesTitle: 'Valores',
      teamEyebrow: 'Equipa',
      teamTitle: 'Equipa da Famba Tours',
      objectivesEyebrow: 'Objectivos / Metas',
      objectivesTitle: 'Objectivos da Famba Tours',
      viewPackages: 'Ver pacotes',
      requestQuote: 'Solicitar orçamento',
    },
    contacts: {
      eyebrow: 'Informações de Contacto',
      titlePrefix: 'Contactos da',
      subtitleSuffix: 'localizada na',
      locationTitle: 'Localização',
      hoursTitle: 'Horários de funcionamento',
      phoneTitle: 'Contacto para chamadas e WhatsApp',
      or: 'ou',
      openWhatsapp: 'Abrir WhatsApp',
      emailTitle: 'Email e correio electrónico',
      socialTitle: 'Plataformas digitais da empresa',
      formTitle: 'Envie-nos uma mensagem',
      formSubtitle: 'Responderemos pelo meio de contacto indicado.',
      sentTitle: 'Mensagem registada',
      sentThanks: 'Obrigado',
      sentBody: 'Pode também enviar directamente pelo Whatsapp Business',
      sendWhatsapp: 'Enviar por WhatsApp',
      newMessage: 'Nova mensagem',
      nameLabel: 'Nome completo',
      emailLabel: 'Email',
      phoneLabel: 'Telefone / WhatsApp',
      messageLabel: 'Mensagem',
      submit: 'Enviar mensagem',
      errNameMsg: 'Por favor, indique o seu nome e a mensagem.',
      errContact: 'Indique pelo menos um e-mail ou contacto telefónico.',
      errEmail: 'Por favor, introduza um endereço de e-mail válido.',
    },
    booking: {
      eyebrow: 'Reservas e orçamentos',
      titleSubmitted: 'Pedido registado',
      titleReserva: 'Efectuar reserva',
      titleOrcamento: 'Solicitar orçamento',
      subtitleSubmitted:
        'A equipa da Famba Tours entrará em contacto através do Whatsapp Business ou email.',
      refReserva: 'Referência da reserva',
      refOrcamento: 'Referência do orçamento',
      copied: 'Copiado',
      copyRef: 'Copiar referência',
      selectedService: 'Serviço seleccionado',
      statusLabel: 'Estado',
      pendingStatus: 'Pendente de validação',
      destDeparture: 'Destino / Local de partida',
      preferredDate: 'Data pretendida',
      flexible: '(flexível)',
      participants: 'Participantes',
      adultWord: 'adulto(s)',
      childWord: 'criança(s)',
      contactLabel: 'Contacto',
      sendWhatsapp: 'Enviar no Whatsapp Business',
      newRequest: 'Novo pedido',
      steps: ['Serviço', 'Participantes', 'Data', 'Contacto', 'Revisão'],
      stepsAria: 'Etapas do pedido',
      step1Title: '01 — Escolha o pacote ou serviço',
      tabPackages: 'Pacotes turísticos',
      tabServices: 'Produtos e Serviços',
      tabCustom: 'Itinerário turístico',
      customDescLabel: 'Descreva os serviços ou atractivos pretendidos',
      customDescPlaceholder:
        'Ex.: City tour, ecoturismo, visitas guiadas interpretativas, eventos culturais...',
      destinationLabel: 'Destino',
      departureLabel: 'Local de partida',
      step2Title: '02 — Participantes',
      adultsLabel: 'Adultos',
      childrenLabel: 'Crianças',
      decrease: 'Diminuir',
      increase: 'Aumentar',
      extrasTitle: 'Outros serviços (sob consulta)',
      step3Title: '03 — Data pretendida',
      dateLabel: 'Data',
      flexibleLabel: 'Data flexível',
      step4Title: '04 — Dados de contacto',
      countryLabel: 'País',
      defaultCountry: 'Moçambique',
      notesLabel: 'Observações (opcional)',
      step5Title: '05 — Revisão',
      modeLabel: 'Modalidade',
      serviceLabel: 'Serviço',
      destAndDeparture: 'Destino e partida',
      noExtras: 'Nenhum seleccionado',
      otherServices: 'Outros serviços',
      prev: 'Anterior',
      next: 'Continuar',
      submitReserva: 'Confirmar pedido de reserva',
      submitOrcamento: 'Enviar pedido de orçamento',
      recentTitle: 'Pedidos recentes neste dispositivo',
      modeReservaShort: 'Reserva',
      modeOrcamentoShort: 'Orçamento',
      errService: 'Seleccione um serviço ou pacote turístico.',
      errDest: 'Indique o destino pretendido.',
      errAdults: 'É necessário pelo menos 1 participante adulto.',
      errDate: 'Seleccione a data pretendida.',
      errName: 'Por favor, indique o seu nome completo.',
      errPhone: 'Por favor, indique o contacto telefónico ou WhatsApp.',
      errEmail: 'Por favor, indique um email válido.',
    },
    review: {
      modalTitle: 'Avaliar serviço',
      close: 'Fechar',
      thankYouTitle: 'Obrigado pela sua avaliação!',
      thankYouBody: 'Agradecemos o seu tempo e a preferência pela Famba Tours.',
      serviceLabel: 'Serviço ou pacote',
      packagesGroup: 'Pacotes turísticos',
      servicesGroup: 'Produtos e serviços',
      otherService: 'Outro serviço',
      nameLabel: 'Seu nome (opcional)',
      namePlaceholder: 'Nome',
      codeLabel: 'Código da reserva (opcional)',
      recommendLabel: 'Recomendaria?',
      recommendOptions: { Sim: 'Sim', Talvez: 'Talvez', Não: 'Não' },
      improvementLabel: 'Que aspecto devemos melhorar? (opcional)',
      improvementPlaceholder: 'Deixe um comentário ou sugestão...',
      submit: 'Enviar avaliação',
      submitting: 'A enviar...',
      errMissingRating: 'Por favor, avalie "{label}" de 1 a 5 estrelas.',
      errRecommend: 'Por favor, indique se recomendaria a Famba Tours.',
      errSubmit:
        'Não foi possível enviar a avaliação. Verifique a ligação e tente novamente.',
      starWord: 'estrela',
      starsWord: 'estrelas',
    },
  },
  en: {
    nav: {
      inicio: 'Home',
      experiencias: 'Services & Products',
      pacotes: 'Packages',
      sobre: 'About us',
      contactos: 'Contact',
      reservar: 'Book now',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      language: 'Language',
    },
    footer: {
      navigation: 'Navigation',
      packagesLink: 'Tour packages',
      reviewLink: 'Rate your experience',
      contactHeading: 'Contact Information',
      whatsappGreeting:
        'Hello Famba Tours! I would like more information about your products and services.',
    },
    home: {
      heroLine1: 'A New way to Explore,',
      heroLine2: 'Transform and Impact Local Communities',
      trust1: 'Qualified and certified tour guides',
      trust2: 'Every day of the week and on holidays',
      servicesEyebrow: 'Products and Services Offered',
      servicesTitle: 'Famba Tours Services & Products',
      viewAll14: 'View all 14 services',
      packagesEyebrow: 'Tour Packages & Itineraries',
      packagesTitle: 'Natural, historical and cultural heritage',
      viewPackages: 'View packages',
      cultureEyebrow: 'Cultural tourism',
      cultureTitle: 'Local cultural events',
      teamEyebrow: 'Who we are',
      teamTitle: 'Famba Tours Team',
      teamLink: 'History, mission and vision',
      hoursLabel: 'Opening hours:',
      requestQuote: 'Request a quote',
      onRequest: 'On request',
      request: 'Request',
      seeMore: 'See more',
      rate: 'Rate',
      country: 'Mozambique',
      whatsappAria: 'Chat with Famba Tours on WhatsApp',
      whatsappFloatGreeting:
        'Hello Famba Tours! I would like to speak with the team.',
    },
    catalog: {
      servicesHeading: 'Products and Services Offered',
      packagesHeading: 'Tour Packages & Itineraries',
      notFound: 'Content not found.',
      back: 'Back',
      highlights: 'Highlights',
      activities: 'Itinerary activities',
      infoLabel: 'Information',
      bookNow: 'Make a booking',
      requestQuote: 'Request a quote',
      ratePackage: 'Rate this package',
      rateService: 'Rate this service',
      packageCategory: 'Tour packages and itineraries',
    },
    about: {
      eyebrow: 'Our Motto / Slogan',
      whoWeAre: 'Who we are',
      historyTitle: 'History of Famba Tours',
      competitiveTitle: 'Competitive advantages of choosing our services',
      execSummaryEyebrow: 'Executive Summary',
      solutionsTitle: 'Solutions offered to the market',
      missionEyebrow: '01 · Mission',
      missionTitle: 'Mission',
      visionEyebrow: '02 · Vision',
      visionTitle: 'Vision',
      valuesTitle: 'Values',
      teamEyebrow: 'Team',
      teamTitle: 'Famba Tours Team',
      objectivesEyebrow: 'Objectives / Goals',
      objectivesTitle: 'Famba Tours Objectives',
      viewPackages: 'View packages',
      requestQuote: 'Request a quote',
    },
    contacts: {
      eyebrow: 'Contact Information',
      titlePrefix: 'Contact',
      subtitleSuffix: 'located in',
      locationTitle: 'Location',
      hoursTitle: 'Opening hours',
      phoneTitle: 'Phone and WhatsApp contact',
      or: 'or',
      openWhatsapp: 'Open WhatsApp',
      emailTitle: 'Email addresses',
      socialTitle: 'Company digital platforms',
      formTitle: 'Send us a message',
      formSubtitle: 'We will reply via the contact method provided.',
      sentTitle: 'Message recorded',
      sentThanks: 'Thank you',
      sentBody: 'You can also send it directly via Whatsapp Business',
      sendWhatsapp: 'Send via WhatsApp',
      newMessage: 'New message',
      nameLabel: 'Full name',
      emailLabel: 'Email',
      phoneLabel: 'Phone / WhatsApp',
      messageLabel: 'Message',
      submit: 'Send message',
      errNameMsg: 'Please enter your name and message.',
      errContact: 'Please provide at least an email or phone number.',
      errEmail: 'Please enter a valid email address.',
    },
    booking: {
      eyebrow: 'Bookings & quotes',
      titleSubmitted: 'Request submitted',
      titleReserva: 'Make a booking',
      titleOrcamento: 'Request a quote',
      subtitleSubmitted:
        'The Famba Tours team will contact you via Whatsapp Business or email.',
      refReserva: 'Booking reference',
      refOrcamento: 'Quote reference',
      copied: 'Copied',
      copyRef: 'Copy reference',
      selectedService: 'Selected service',
      statusLabel: 'Status',
      pendingStatus: 'Pending validation',
      destDeparture: 'Destination / Departure point',
      preferredDate: 'Preferred date',
      flexible: '(flexible)',
      participants: 'Participants',
      adultWord: 'adult(s)',
      childWord: 'child(ren)',
      contactLabel: 'Contact',
      sendWhatsapp: 'Send on Whatsapp Business',
      newRequest: 'New request',
      steps: ['Service', 'Participants', 'Date', 'Contact', 'Review'],
      stepsAria: 'Request steps',
      step1Title: '01 — Choose a package or service',
      tabPackages: 'Tour packages',
      tabServices: 'Products & Services',
      tabCustom: 'Tourist itinerary',
      customDescLabel: 'Describe the services or attractions you want',
      customDescPlaceholder:
        'E.g.: City tour, ecotourism, guided interpretive visits, cultural events...',
      destinationLabel: 'Destination',
      departureLabel: 'Departure point',
      step2Title: '02 — Participants',
      adultsLabel: 'Adults',
      childrenLabel: 'Children',
      decrease: 'Decrease',
      increase: 'Increase',
      extrasTitle: 'Additional services (on request)',
      step3Title: '03 — Preferred date',
      dateLabel: 'Date',
      flexibleLabel: 'Flexible date',
      step4Title: '04 — Contact details',
      countryLabel: 'Country',
      defaultCountry: 'Mozambique',
      notesLabel: 'Notes (optional)',
      step5Title: '05 — Review',
      modeLabel: 'Request type',
      serviceLabel: 'Service',
      destAndDeparture: 'Destination and departure',
      noExtras: 'None selected',
      otherServices: 'Additional services',
      prev: 'Back',
      next: 'Continue',
      submitReserva: 'Confirm booking request',
      submitOrcamento: 'Send quote request',
      recentTitle: 'Recent requests on this device',
      modeReservaShort: 'Booking',
      modeOrcamentoShort: 'Quote',
      errService: 'Please select a service or tour package.',
      errDest: 'Please select a destination.',
      errAdults: 'At least 1 adult participant is required.',
      errDate: 'Please select a preferred date.',
      errName: 'Please enter your full name.',
      errPhone: 'Please enter your phone number or WhatsApp.',
      errEmail: 'Please enter a valid email address.',
    },
    review: {
      modalTitle: 'Rate service',
      close: 'Close',
      thankYouTitle: 'Thank you for your review!',
      thankYouBody: 'We appreciate your time and for choosing Famba Tours.',
      serviceLabel: 'Service or package',
      packagesGroup: 'Tour packages',
      servicesGroup: 'Products and services',
      otherService: 'Other service',
      nameLabel: 'Your name (optional)',
      namePlaceholder: 'Name',
      codeLabel: 'Booking code (optional)',
      recommendLabel: 'Would you recommend us?',
      recommendOptions: { Sim: 'Yes', Talvez: 'Maybe', Não: 'No' },
      improvementLabel: 'What should we improve? (optional)',
      improvementPlaceholder: 'Leave a comment or suggestion...',
      submit: 'Submit review',
      submitting: 'Submitting...',
      errMissingRating: 'Please rate "{label}" from 1 to 5 stars.',
      errRecommend: 'Please indicate whether you would recommend Famba Tours.',
      errSubmit:
        'Could not submit your review. Please check your connection and try again.',
      starWord: 'star',
      starsWord: 'stars',
    },
  },
  ...UI_EXTRA,
} as const;
