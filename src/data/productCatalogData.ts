export interface ProductCatalogData {
  id: string;
  name: string;
  badge: string;
  subname: string;
  category: 'arch' | 'auto' | 'marine' | 'aero';
  line: 'select' | 'aerocore' | 'neoskin';
  image: string;
  shortDescription: string;
  fullDescription: string;
  keyMetrics: {
    ir: string;
    uv: string;
    tser: string;
    warranty: string;
    thickness?: string;
  };
  benefits: {
    title: string;
    description: string;
    icon: string;
  }[];
  specs: {
    vlt: string;
    irer: string;
    tsr: string;
    thickness: string;
    material: string;
    glareReduction: string;
  };
}

export const PRODUCT_CATALOG: ProductCatalogData[] = [
  // ==========================================
  // WINF SELECT (ARQUITETURA) - WINF™ ARCHITECTURAL COLLECTION
  // ==========================================
  {
    id: 'select-blackpro',
    name: 'WINF™ BlackPro®',
    subname: 'TTA15 | Não Metalizada • Fumê',
    badge: 'PRIVACIDADE E CONFORTO',
    category: 'arch',
    line: 'select',
    image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=2400',
    shortDescription: 'Película arquitetônica premium para clientes que desejam privacidade, redução de calor e visual sofisticado.',
    fullDescription: 'Tecnologia Carbon Film com tonalidade Black. Maior privacidade, redução do calor, proteção UV, economia de energia e redução do ofuscamento.',
    keyMetrics: { ir: '73%', uv: '99%', tser: 'N/A', warranty: '10 Anos' },
    benefits: [
      { title: 'Privacidade e Estética', description: 'Visual sofisticado e recluso.', icon: 'Eye' },
      { title: 'Conforto Térmico', description: 'Redução eficaz do ofuscamento e do calor.', icon: 'Sun' }
    ],
    specs: { vlt: '15%', irer: '73%', tsr: 'N/A', thickness: '2 mil', material: 'Carbon Film', glareReduction: 'N/A' }
  },
  {
    id: 'select-dualreflect',
    name: 'WINF™ DualReflect®',
    subname: 'SI15 | Refletiva • Controle Solar',
    badge: 'MÁXIMO CONTROLE SOLAR',
    category: 'arch',
    line: 'select',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2400',
    shortDescription: 'Película de máxima eficiência para fachadas expostas ao sol.',
    fullDescription: 'Tecnologia Reflective Solar Control com acabamento Silver Reflective. Máxima rejeição solar, privacidade diurna, e visual corporativo premium.',
    keyMetrics: { ir: 'Alto', uv: '99%', tser: 'N/A', warranty: '10 Anos' },
    benefits: [
      { title: 'Privacidade Diurna', description: 'Alta reflexividade externa e privacidade durante o dia.', icon: 'Eye' },
      { title: 'Economia Energética', description: 'Redução significativa do brilho e calor.', icon: 'Sun' }
    ],
    specs: { vlt: '15%', irer: 'N/A', tsr: 'N/A', thickness: 'N/A', material: 'Reflective Solar Control', glareReduction: 'N/A' }
  },
  {
    id: 'select-invisible-pro',
    name: 'WINF™ Invisible Pro®',
    subname: 'HT75100 | Alta Transparência',
    badge: 'PROTEÇÃO NATURAL',
    category: 'arch',
    line: 'select',
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=2072',
    shortDescription: 'Proteção térmica premium mantendo a aparência natural do vidro.',
    fullDescription: 'Tecnologia Nano Ceramic de alta transparência. Mantém a estética original do vidro com alta redução térmica e proteção UV.',
    keyMetrics: { ir: '95%', uv: '99%', tser: 'N/A', warranty: '10 Anos' },
    benefits: [
      { title: 'Estética Preservada', description: 'Mantém a aparência original e transparente.', icon: 'Eye' },
      { title: 'Redução Térmica', description: 'Bloqueia 95% do calor IR sem escurecer o vidro.', icon: 'Sun' }
    ],
    specs: { vlt: '75%', irer: '95%', tsr: 'N/A', thickness: '2 mil', material: 'Nano Ceramic', glareReduction: 'N/A' }
  },
  {
    id: 'select-invisible-elite',
    name: 'WINF™ Invisible Elite®',
    subname: 'TOP70 | Ultra Premium',
    badge: 'TECNOLOGIA SUPREMA',
    category: 'arch',
    line: 'select',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2670&auto=format&fit=crop',
    shortDescription: 'A película arquitetônica mais avançada da WINF.',
    fullDescription: 'Sputtering Ceramic Technology para fachadas de luxo e projetos AAA. Máxima rejeição de calor e transparência excepcional.',
    keyMetrics: { ir: '98%', uv: '99%', tser: 'N/A', warranty: '10 Anos' },
    benefits: [
      { title: 'Clareza Absoluta', description: 'Ultra Clear com transmissão luminosa de 70%.', icon: 'Eye' },
      { title: 'Conforto Máximo', description: 'Rejeição de calor de 98% e conforto térmico superior.', icon: 'Sun' }
    ],
    specs: { vlt: '70%', irer: '98%', tsr: 'N/A', thickness: '2 mil', material: 'Sputtering Ceramic', glareReduction: 'N/A' }
  },

  // ==========================================
  // ==========================================
  // AEROCORE WINDOWFILM
  // ==========================================
  {
    id: 'aerocore-ghost',
    name: 'AeroCore™ Ghost',
    subname: 'HP-Series | Performance Tingida',
    badge: 'CONFORTO DIÁRIO',
    category: 'auto',
    line: 'aerocore',
    image: 'https://images.unsplash.com/photo-1611016186450-41da9d07372d?q=80&w=2600&auto=format&fit=crop',
    shortDescription: 'A linha de entrada de alta performance, ideal para conforto diário e privacidade clássica.',
    fullDescription: 'Filme arquitetônico e automotivo de alta precisão com tecnologia primária de termo-absorção clássica e alta estabilidade de cor.',
    keyMetrics: { ir: '58%', uv: '92%', tser: 'N/A', warranty: '3 Anos' },
    benefits: [
      { title: 'Conforto e Privacidade', description: 'Ideal para conforto diário e privacidade clássica.', icon: 'Eye' },
    ],
    specs: { vlt: '05%, 15%, 35%', irer: '58%', tsr: 'N/A', thickness: 'N/A', material: 'Performance Tingida', glareReduction: 'N/A' }
  },
  {
    id: 'aerocore-phantom',
    name: 'AeroCore™ Phantom',
    subname: 'TTA-Series | Carbono Estrutural',
    badge: 'CONTROLE TÉRMICO',
    category: 'auto',
    line: 'aerocore',
    image: 'https://images.unsplash.com/photo-1542382103-997f7422f6d0?q=80&w=2670&auto=format&fit=crop',
    shortDescription: 'A evolução do controle térmico. Proteção avançada que não interfere em sinais GPS e conectividade.',
    fullDescription: 'Filme arquitetônico e automotivo de alta precisão com tecnologia primária de matriz não-metálica e estabilidade de cor muito alta.',
    keyMetrics: { ir: '73%', uv: '99%', tser: 'N/A', warranty: '10 Anos' },
    benefits: [
      { title: 'Zero Interferência', description: 'Matriz estrutural que não bloqueia GPS, 5G ou tags de pedágio.', icon: 'Shield' },
    ],
    specs: { vlt: '05%, 15%, 35%', irer: '73%', tsr: 'N/A', thickness: 'N/A', material: 'Carbono Estrutural', glareReduction: 'N/A' }
  },
  {
    id: 'aerocore-spectre',
    name: 'AeroCore™ Spectre',
    subname: 'HT-Series | Nano-Cerâmica',
    badge: 'ÁPICE DA TECNOLOGIA',
    category: 'auto',
    line: 'aerocore',
    image: 'https://images.unsplash.com/photo-1621360662232-a50e599b8287?q=80&w=2684&auto=format&fit=crop',
    shortDescription: 'O ápice da tecnologia em rejeição de calor com conforto extremo, utilizando nanopartículas injetadas.',
    fullDescription: 'Tecnologia primária com nanopartículas cerâmicas, garantindo estabilidade de cor absoluta, conforto extremo e 95% de bloqueio térmico.',
    keyMetrics: { ir: '95%', uv: '99%', tser: 'N/A', warranty: '10 Anos' },
    benefits: [
      { title: 'Bloqueio Extremo IR', description: 'As nanopartículas interceptam 95% das ondas infravermelhas causadoras de calor.', icon: 'Sun' },
    ],
    specs: { vlt: '05%, 15%, 35%', irer: '95%', tsr: 'N/A', thickness: 'N/A', material: 'Nano-Cerâmica', glareReduction: 'N/A' }
  },
  {
    id: 'aerocore-wraith70',
    name: 'AeroCore™ Wraith 70',
    subname: 'TOP-Series | Sputtering Iônico',
    badge: 'MÁXIMA PERFORMANCE',
    category: 'auto',
    line: 'aerocore',
    image: 'https://images.unsplash.com/photo-1605342417724-11e2fbc0cb99?q=80&w=2614&auto=format&fit=crop',
    shortDescription: 'Para clientes que exigem a mais alta performance térmica do planeta, mantendo o vidro perfeitamente transparente.',
    fullDescription: 'Tecnologia de sputtering multicamada garante estabilidade de cor absoluta, tornando a película praticamente invisível com o máximo de proteção térmica.',
    keyMetrics: { ir: '98%', uv: '99%', tser: 'N/A', warranty: '10 Anos' },
    benefits: [
      { title: 'Transparência Absoluta', description: 'Visibilidade cristalina de 70% VLT, ideal para para-brisas e arquitetura limpa.', icon: 'Eye' },
    ],
    specs: { vlt: '70%', irer: '98%', tsr: 'N/A', thickness: 'N/A', material: 'Sputtering Multicamada', glareReduction: 'N/A' }
  },

  // ==========================================
  // NEOSKIN DEFENSE (PPF & LIQUID)
  // ==========================================
  {
    id: 'neoskin-bunker150',
    name: 'NeoSkin™ BKR-150 Bunker',
    subname: 'TPU Elastomérico Premium | 150 Microns',
    badge: 'DEFESA INVISÍVEL',
    category: 'auto',
    line: 'neoskin',
    image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?q=80&w=2574&auto=format&fit=crop',
    shortDescription: 'Defesa balística invisível para proteção do dia-a-dia contra pedriscos, arranhões e desgastes.',
    fullDescription: 'Tecnologia primária de auto-cura estrutural térmica, resistência química alta a ácidos leves, chuva ácida e sal, com 99% de bloqueio ativo UV anti-amarelamento.',
    keyMetrics: { ir: 'N/A', uv: '99%', tser: 'N/A', warranty: '8 Anos', thickness: '6.0 Mil (150 Microns)' },
    benefits: [
      { title: 'Auto-Cura Estrutural', description: 'Regeneração contra pequenos riscos apenas com o calor do sol ou água quente.', icon: 'Shield' },
    ],
    specs: { vlt: '100%', irer: 'N/A', tsr: 'N/A', thickness: '6.0 Mil', material: 'TPU Elastomérico Premium', glareReduction: '0%' }
  },
  {
    id: 'neoskin-apocalypse190',
    name: 'NeoSkin™ APX-190 Apocalypse',
    subname: 'TPU Blindado Militar | 190 Microns',
    badge: 'RESISTÊNCIA BRUTAL',
    category: 'auto',
    line: 'neoskin',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2670&auto=format&fit=crop',
    shortDescription: 'Nossa armadura mais espessa e resistente, projetada para suportar os impactos mais brutais nas rodovias e pistas.',
    fullDescription: 'Tecnologia de auto-cura instantânea por calor, com 450% de alongamento máximo. Resistência química absoluta contra solventes, combustíveis e detritos.',
    keyMetrics: { ir: 'N/A', uv: '99.9%', tser: 'N/A', warranty: 'Vitalícia', thickness: '7.5 Mil (190 Microns)' },
    benefits: [
      { title: 'Barreira Espectral 99.9%', description: 'Anti-amarelamento absoluto e defesa química extrema.', icon: 'Shield' },
    ],
    specs: { vlt: '100%', irer: 'N/A', tsr: 'N/A', thickness: '7.5 Mil', material: 'TPU Blindado Militar', glareReduction: '0%' }
  },
  {
    id: 'neoskin-ghostliquid',
    name: 'NeoSkin™ GHT-LIQ Ghost Liquid',
    subname: 'Nano-Cerâmico Vitrificador 9H',
    badge: 'BRILHO EXTREMO',
    category: 'auto',
    line: 'neoskin',
    image: 'https://images.unsplash.com/photo-1620336655174-32ff84ee624d?q=80&w=2574&auto=format&fit=crop',
    shortDescription: 'Cristalização química para máxima repelência de água e brilho espelhado extremo.',
    fullDescription: 'Cristalização de Sílica 9H em camada nano (10-15 nm). Propriedades ultra-hidrofóbicas e estabilizador térmico ativo.',
    keyMetrics: { ir: 'N/A', uv: 'Estabilizador Ativo', tser: 'N/A', warranty: '3 Anos', thickness: '10-15 nm' },
    benefits: [
      { title: 'Ultra-Hidrofóbico', description: 'Efeito lotus que repele líquidos, tornando a superfície auto-limpante e anti-corrosiva.', icon: 'Droplets' },
    ],
    specs: { vlt: '100%', irer: 'N/A', tsr: 'N/A', thickness: 'Nano (10-15nm)', material: 'Sílica 9H Vitrificadora', glareReduction: '0%' }
  }
];
