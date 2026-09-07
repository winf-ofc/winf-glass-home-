import React, { useState } from "react";
import { ScrollStorySection, StoryStage, BrandLogoConfig } from "./ScrollStorySection";
import {
  Sun,
  Sparkles,
  ShieldCheck,
  Building2,
  Zap,
  Car,
  Shield,
  Flame,
  Droplets,
  Activity,
  Lock,
  Layers,
  Eye,
  TrendingDown,
  Award,
} from "lucide-react";

interface PageWinfProps {
  onEnter?: () => void;
  onBack?: () => void;
}

// ----------------------------------------------------
// 1. WINF SELECT™ ARCHITECTURAL STORYTELLING DATA (FLAGSHIP MATRIZ)
// ----------------------------------------------------
const WINF_SELECT_LOGO: BrandLogoConfig = {
  prefix: "WINF",
  highlight: "SELECT",
  suffix: "™",
  subtitle: "ARCHITECTURAL SERIES • FLAGSHIP MATRIZ • CONTROLE SOLAR SELETIVO",
};

const WINF_SELECT_STAGES: StoryStage[] = [
  {
    id: "select-logo",
    range: [0.0, 0.12],
    act: "WINF SELECT™ • FLAGSHIP",
    badge: "A Matriz Primária da Engenharia WINF",
    title: "WINF SELECT",
    icon: Building2,
  },
  {
    id: "select-act-1",
    range: [0.12, 0.24],
    act: "ATO I • O PARADOXO DA LUZ",
    badge: "A Tensão da Luz em Fachadas Monumentais",
    title: "A Luz que Você Exige.",
    titleAccent: "O Calor que Ninguém Suporta.",
    copy: "A arquitetura contemporânea e residências de altíssimo padrão exigem grandes panos de vidro, integração plena com o horizonte e luz natural pura. Porém, o vidro comum transforma ambientes em estufas térmicas inabitáveis, obrigando a esconder a paisagem atrás de cortinas e persianas pesadas.",
    highlights: [
      { value: "75%", label: "Luminosidade Preservada", sub: "Sem escurecer ambientes nem gerar efeito caverna" },
      { value: "3x Mais", label: "Carga Térmica no Vidro Comum", sub: "Radiação direta acumulando até 65°C no vidro" },
    ],
    comparison: {
      without: "Vidro comum desprotegido: aquecimento excessivo, ofuscamento contínuo em telas e dependência de persianas fechadas.",
      withWinf: "WINF Select™: conforto térmico instantâneo, claridade cristalina e 100% de integração com a paisagem externa.",
    },
    tagPills: ["Fachadas Monumentais", "Conforto Visual", "Preservação da Paisagem", "Zero Efeito Caverna"],
    applicationContext: "Residências Triple-A, Coberturas Panorâmicas e Fachadas Corporativas",
    icon: Sun,
  },
  {
    id: "select-act-2",
    range: [0.24, 0.36],
    act: "ATO II • NANO-ENGENHARIA SPUTTERING",
    badge: "Sputtering Iônico & Matriz Atômica Cerâmica",
    title: "Física Seletiva Atômica.",
    titleAccent: "98% de Rejeição Infravermelha (IR).",
    copy: "WINF Select™ redefiniu a termodinâmica em vidros arquitetônicos. Nanocamadas cerâmicas pulverizadas a vácuo com íons nobres agem como uma barreira seletiva: filtram e repelem 98% da radiação infravermelha (780nm a 2500nm), permitindo que a luz pura atravesse sem aquecer a massa do vidro.",
    highlights: [
      { value: "98%", label: "Rejeição Infravermelha Real (IR)", sub: "Bloqueio do calor solar invisível" },
      { value: "2 Mil", label: "Espessura Atômica Ultrafina", sub: "Matriz multicamada de alta tecnologia" },
    ],
    specs: [
      { label: "Tecnologia", value: "Sputtering Ceramic Deposition" },
      { label: "Espectro Bloqueado", value: "780nm – 2500nm (Infravermelho)" },
      { label: "Absorção Térmica", value: "< 5% (Não gera estresse no vidro)" },
      { label: "Composição", value: "100% Inorgânica (Zero Oxidação)" },
    ],
    bulletPoints: [
      "Reflete o calor antes de penetrar no vidro, eliminando riscos de trincas térmicas.",
      "Calibração nanométrica para neutralidade óptica e reprodução fiel das cores naturais.",
      "Estrutura 100% não metalizada — não oxida e é totalmente transparente para sinais Wi-Fi e 5G.",
    ],
    tagPills: ["Nanotecnologia Cerâmica", "Deposição a Vácuo", "Zero Absorção Térmica", "Estabilidade Química"],
    icon: Sparkles,
  },
  {
    id: "select-act-3",
    range: [0.36, 0.48],
    act: "ATO III • EFICIÊNCIA ENERGÉTICA & HVAC",
    badge: "Termodinâmica & Retorno de Investimento (ROI)",
    title: "Redução de Carga Térmica.",
    titleAccent: "Até 35% de Economia em Climatização.",
    copy: "Ao barrar a entrada maciça de calor no plano da fachada, os sistemas de ar-condicionado operam com folga. Isso reduz o ciclo de trabalho dos compressores, extingue zonas quentes (hotspots) perto das janelas e estabiliza o conforto bioclimático do imóvel.",
    highlights: [
      { value: "-35%", label: "Consumo com Climatização", sub: "Economia contínua na conta de energia elétrica" },
      { value: "-12°C", label: "Sensação Térmica no Ambiente", sub: "Medição imediata no plano envidraçado" },
      { value: "18-36m", label: "Payback Energético", sub: "Retorno do investimento com economia de energia" },
    ],
    specs: [
      { label: "Fator Solar (SHGC)", value: "< 0.36 Alta Eficiência" },
      { label: "Redução de Carga", value: "Até 380 W/m² barrados" },
      { label: "Certificações", value: "Pontuação para Selo LEED & Aqua" },
      { label: "Desempenho", value: "Conforme NBR 15575" },
    ],
    bulletPoints: [
      "Eliminação de hotspots e correntes de convecção térmica próximas a janelas e sacadas.",
      "Aumento expressivo da vida útil dos compressores e chillers de climatização predial.",
      "Valorização patrimonial e sustentabilidade reconhecida em laudos de eficiência energética.",
    ],
    tagPills: ["Eficiência Energética", "Certificação LEED", "Payback Acelerado", "Conforto Bioclimático"],
    icon: TrendingDown,
  },
  {
    id: "select-act-4",
    range: [0.48, 0.60],
    act: "ATO IV • PROTEÇÃO DE ACERVO & ARTE",
    badge: "Bloqueio Ultravioleta FPS 1000+",
    title: "Preservação de Patrimônio.",
    titleAccent: "99.9% de Proteção UV Permanente.",
    copy: "Pisos de madeira nobre (peroba mica, carvalho, cumaru), tapeçarias orientais, estofamentos de linho, couros nobres e quadros de acervo sofrem degradação fotoquímica irreversível pela radiação UV. WINF Select™ cria um escudo contínuo contra o envelhecimento precoce sem alterar as cores do projeto.",
    highlights: [
      { value: "99.9%", label: "Bloqueio UV Total (A & B)", sub: "Espectro 300nm a 400nm neutralizado" },
      { value: "FPS 1000+", label: "Fator de Proteção Solar", sub: "Escudo dermatológico e patrimonial" },
    ],
    comparison: {
      without: "Sem Proteção: Desbotamento severo de assoalhos em poucos meses, ressecamento de couros e perda de valor do acervo.",
      withWinf: "Com WINF Select™: Preservação vitalícia de acabamentos nobres com fidelidade cromática 100% inalterada.",
    },
    specs: [
      { label: "Fator UV", value: "FPS 1000+ Dermal Shield" },
      { label: "Preservação", value: "Madeiras Nobres, Couros & Telas" },
      { label: "Fidelidade", value: "100% Cores e Texturas Preservadas" },
      { label: "Garantia", value: "10 Anos Homologada em Certificado" },
    ],
    tagPills: ["Proteção UV Total", "Preservação de Acervos", "Madeiras Nobres", "FPS 1000+"],
    icon: ShieldCheck,
  },
  {
    id: "select-act-5",
    range: [0.60, 0.74],
    act: "ATO V • PRIVACIDADE & CONTROLE ÓPTICO",
    badge: "Dual-Reflect & Clareza Noturna sem Espelho Interno",
    title: "Privacidade Sob Demanda.",
    titleAccent: "Visão Cristalina de Dentro para Fora.",
    copy: "Para salas de reunião corporativas, coberturas urbanas e fachadas poentes, formulamos tecnologias de reflexão diferencial e tonalidades fumê refinadas: garantem total privacidade diurna do lado de fora, mantendo transparência cristalina do lado de dentro sem o incômodo efeito espelho à noite.",
    highlights: [
      { value: "82%", label: "Redução de Brilho Excessivo", sub: "Conforto absoluto para leitura e telas" },
      { value: "< 8%", label: "Reflexão Interna Noturna", sub: "Visão externa límpida mesmo com luzes acesas" },
    ],
    specs: [
      { label: "Reflexão Interna", value: "< 8% Baixa Reflexividade Noturna" },
      { label: "Controle de Glare", value: "Redução de 82% do brilho solar" },
      { label: "Estética Externa", value: "Silver Mirror ou Charcoal Black" },
      { label: "Aplicações", value: "Salas de Reunião, Coberturas, Fachadas" },
    ],
    bulletPoints: [
      "Permite admirar a iluminação da cidade à noite sem enxergar o próprio reflexo no vidro.",
      "Leitura impecável em monitores e telas corporativas mesmo com sol direto na fachada.",
      "Harmonia visual impecável com esquadrias minimalistas e perfis escuros contemporâneos.",
    ],
    tagPills: ["Controle de Brilho", "Privacidade Diurna", "Baixa Reflexão Noturna", "Elegância Corporativa"],
    icon: Eye,
  },
  {
    id: "select-act-6",
    range: [0.74, 0.88],
    act: "ATO VI • O ARSENAL ARQUITETÔNICO",
    badge: "4 Linhas Homologadas para Cada Desafio de Projeto",
    title: "A Coleção WINF Select™.",
    titleAccent: "Invisible Elite • Pro • DualReflect • BlackPro.",
    copy: "Uma matriz completa de soluções arquitetônicas de alto padrão desenvolvidas para atender com precisão milimétrica as exigências de arquitetos, designers de interiores e construtoras de elite.",
    highlights: [
      { value: "4 Séries", label: "Linhas Homologadas", sub: "Da transparência máxima ao controle solar denso" },
      { value: "10 Anos", label: "Garantia Integral de Fábrica", sub: "Registrada e rastreável no WINF Vault™" },
    ],
    specs: [
      { label: "Invisible Elite® TOP70", value: "70% VLT • 98% IR • Sputtering Ceramic Ultra Premium" },
      { label: "Invisible Pro® HT75100", value: "75% VLT • 95% IR • Nano Ceramic Alta Transparência" },
      { label: "DualReflect® SI15", value: "15% VLT • 99% UV • Refletiva Solar Control para Fachadas" },
      { label: "BlackPro® TTA15", value: "15% VLT • 73% IR • Carbon Film Arquitetônico & Privacidade" },
    ],
    bulletPoints: [
      "Invisible Elite®: O ápice para residências de luxo com panos de vidro monumentais que exigem zero alteração visual.",
      "Invisible Pro®: Alta performance térmica com estética transparente para coberturas e sacadas.",
      "DualReflect®: Máximo controle térmico e privacidade diurna para edifícios comerciais e fachadas voltadas ao poente.",
      "BlackPro®: Sofisticação fumê e privacidade com conforto visual para dormitórios e salas íntimas.",
    ],
    tagPills: ["TOP70 Elite", "HT75100 Pro", "SI15 DualReflect", "TTA15 BlackPro"],
    icon: Layers,
  },
  {
    id: "select-act-7",
    range: [0.88, 1.0],
    act: "ATO VII • HOMOLOGAÇÃO & WINF VAULT™",
    badge: "Padrão de Instalação Master & Rastreabilidade Imutável",
    title: "A Linha Definitiva.",
    titleAccent: "Corte Digital, Instalação Master e Certificado Digital.",
    copy: "A excelência de WINF Select™ é assegurada em todas as etapas: corte automatizado milimétrico via BlackShop™, aplicação por parceiros homologados WINF Partners com certificação técnica e emissão de certificado no WINF Vault™ com registro de lote e garantia de 10 anos.",
    highlights: [
      { value: "10 Anos", label: "Garantia Homologada com Rastreabilidade", sub: "Contra delaminação, bolhas e perda de tonalidade" },
      { value: "100%", label: "Corte Computadorizado", sub: "Zero risco de corte no vidro com lâminas manuais" },
    ],
    specs: [
      { label: "Corte", value: "Robótico Computadorizado BlackShop™" },
      { label: "Aplicação", value: "Rede Credenciada WINF Partners" },
      { label: "Garantia", value: "Certificado Digital com QR Code no WINF Vault™" },
      { label: "Comprovação", value: "Teste Termográfico com Medidor de IR no Local" },
    ],
    bulletPoints: [
      "Especificação técnica assistida e suporte direto para escritórios de arquitetura e engenharia.",
      "Envio de amostras físicas e laudos espectrofotométricos para concorrências e projetos.",
      "Certificado de garantia oficial entregue via WhatsApp com validação por QR Code.",
    ],
    tagPills: ["WINF Vault™", "Garantia 10 Anos", "Corte Milimétrico", "Rede Homologada"],
    icon: Award,
  },
];

// ----------------------------------------------------
// 2. AEROCORE™ AUTOMOTIVE STORYTELLING DATA
// ----------------------------------------------------
const AEROCORE_LOGO: BrandLogoConfig = {
  prefix: "AEROCORE",
  highlight: "",
  suffix: "™",
  subtitle: "THERMAL BARRIER TECHNOLOGY BY WINFOS™ • AUTOMOTIVE HIGH PERFORMANCE",
};

const AEROCORE_STAGES: StoryStage[] = [
  {
    id: "aerocore-logo",
    range: [0.0, 0.2],
    act: "AEROCORE™",
    title: "AEROCORE",
    icon: Car,
  },
  {
    id: "aerocore-act-1",
    range: [0.2, 0.4],
    act: "ATO I • TERMODINÂMICA",
    badge: "Engenharia Aeroespacial no Asfalto",
    title: "Blindagem Térmica Extrema.",
    titleAccent: "Proteção Atômica para o Interior.",
    copy: "Nascida da termodinâmica aeroespacial e adaptada para veículos de alto padrão. A AeroCore® cria uma barreira definitiva contra o calor solar extremo, isolando a cabine sem interferir em frequências 5G, GPS ou sensores autônomos.",
    highlightNumber: "-14°C",
    highlightLabel: "Redução de Temperatura na Cabine",
    specs: [
      { label: "Tecnologia", value: "Carbono & Nano-Cerâmica" },
      { label: "Conectividade", value: "100% Livre de Interferência" },
      { label: "Certificação", value: "Class-1 Aerospace Grade" },
    ],
    icon: Flame,
  },
  {
    id: "aerocore-act-2",
    range: [0.4, 0.6],
    act: "ATO II • NANO-CERÂMICA ATIVA",
    badge: "98.3% Rejeição de Infravermelho",
    title: "Visão Cristalina.",
    titleAccent: "98.3% de Bloqueio Térmico.",
    copy: "Nanopartículas cerâmicas injetadas com densidade molecular extrema interceptam o calor infravermelho antes que ele atravesse o vidro. Climatização instantânea, alívio no ar-condicionado e proteção absoluta de couros nobres e telas digitais.",
    highlightNumber: "98.3%",
    highlightLabel: "Rejeição Infravermelha (IR)",
    specs: [
      { label: "Bloqueio UV", value: "99.9% Total" },
      { label: "Preservação", value: "Couro, Alcântara & Displays" },
      { label: "Garantia", value: "10 Anos Vitalícia Certificada" },
    ],
    icon: Zap,
  },
  {
    id: "aerocore-act-3",
    range: [0.6, 0.8],
    act: "ATO III • DOMÍNIO ÓPTICO",
    badge: "Privacidade & Claridade Absoluta",
    title: "Privacidade Implacável.",
    titleAccent: "Ou Transparência Invisível.",
    copy: "Desde o para-brisa ultra-transparente com Wraith 70 (70% de transmissão luminosa com corte térmico máximo) até a profundidade fumê com as séries Phantom e Ghost, combinando privacidade reclusa e dirigibilidade noturna sem ofuscamento.",
    highlightNumber: "FPS 1000+",
    highlightLabel: "Escudo Solar Dermato-Aprovado",
    specs: [
      { label: "Wraith 70", value: "TOP-Series • Sputtering Iônico" },
      { label: "Spectre", value: "HT-Series • Nano-Cerâmica" },
      { label: "Phantom / Ghost", value: "TTA & HP • Carbon Matrix" },
    ],
    icon: Shield,
  },
  {
    id: "aerocore-act-4",
    range: [0.8, 1.0],
    act: "ATO IV • O ARSENAL AEROCORE",
    badge: "Alta Performance Homologada",
    title: "A Linha AeroCore™.",
    titleAccent: "Wraith 70 • Spectre • Phantom • Ghost.",
    copy: "Aplicada nos supercarros e veículos premium mais exclusivos do país por estúdios de estética e concessionárias homologadas no ecossistema WINF.",
    highlightNumber: "4 Séries",
    highlightLabel: "TOP • HT • TTA • HP Series",
    specs: [
      { label: "Wraith 70", value: "98% IR • Ultra Clear" },
      { label: "Spectre", value: "95% IR • Nano-Cerâmica" },
      { label: "Phantom", value: "73% IR • Carbon Film" },
      { label: "Ghost", value: "58% IR • Performance Tingida" },
    ],
    icon: Car,
  },
];

// ----------------------------------------------------
// 3. NEOSKIN™ PPF & ARMOR COATING STORYTELLING DATA
// ----------------------------------------------------
const NEOSKIN_LOGO: BrandLogoConfig = {
  prefix: "NEOSKIN",
  highlight: "",
  suffix: "™",
  subtitle: "TACTICAL ARMOR PPF & LIQUID DEFENSE SYSTEMS",
};

const NEOSKIN_STAGES: StoryStage[] = [
  {
    id: "neoskin-logo",
    range: [0.0, 0.2],
    act: "NEOSKIN™",
    title: "NEOSKIN",
    icon: Shield,
  },
  {
    id: "neoskin-act-1",
    range: [0.2, 0.4],
    act: "ATO I • DEFESA BALÍSTICA",
    badge: "TPU Militar & Resistência Extrema",
    title: "Blindagem Invisível.",
    titleAccent: "Resistência Brutal contra Detritos.",
    copy: "Desenvolvida para suportar as rodovias mais hostis, impactos de pedriscos em alta velocidade, abrasão química e agressões climáticas severas, preservando 100% da integridade da pintura original de fábrica.",
    highlightNumber: "190 Microns",
    highlightLabel: "Espessura de TPU Blindado Militar",
    specs: [
      { label: "Elasticidade", value: "450% de Alongamento Máximo" },
      { label: "Barreira Química", value: "Anti-Solventes & Chuva Ácida" },
      { label: "Garantia", value: "Vitalícia Homologada" },
    ],
    icon: Shield,
  },
  {
    id: "neoskin-act-2",
    range: [0.4, 0.6],
    act: "ATO II • AUTO-CURA MOLECULAR",
    badge: "Tecnologia Elastomérica com Memória Térmica",
    title: "Auto-Cura Instantânea.",
    titleAccent: "Riscos Cicatrizam com o Calor.",
    copy: "A matriz molecular elastomérica superior reage ao calor do sol ou contato com água morna: micro-riscos, swirls de lavagem e marcas de atrito cicatrizam e desaparecem por completo sem qualquer intervenção manual.",
    highlightNumber: "100%",
    highlightLabel: "Regeneração sob Calor Natural",
    specs: [
      { label: "Fator UV", value: "99.9% Anti-Amarelamento" },
      { label: "Clareza", value: "Óptica Cristalina Ultra-Clear" },
      { label: "Aderência", value: "Acrílica Avançada Anti-Delaminação" },
    ],
    icon: Activity,
  },
  {
    id: "neoskin-act-3",
    range: [0.6, 0.8],
    act: "ATO III • HIDROFOBIA & BRILHO",
    badge: "Efeito Lotus & Cristalização Sílica 9H",
    title: "Hidrofobia Extrema.",
    titleAccent: "Profundidade de Brilho Espelhado.",
    copy: "Tensão superficial ultra-baixa com repelência hidrofóbica ativa. Efeito auto-limpante permanente que repele água, óleo e sujeira pesada, elevando o gloss da lataria a um brilho espelhado perpétuo de showroom.",
    highlightNumber: "9H",
    highlightLabel: "Dureza e Vitrificação Nano-Sílica",
    specs: [
      { label: "Repelência", value: "Ângulo de Contato > 110°" },
      { label: "Acabamento", value: "Ultra Gloss & Satin Stealth" },
      { label: "Proteção", value: "Anti-Manchas de Minerais" },
    ],
    icon: Droplets,
  },
  {
    id: "neoskin-act-4",
    range: [0.8, 1.0],
    act: "ATO IV • A ARMADURA NEOSKIN",
    badge: "Linha Completa de Defesa PPF & Liquid",
    title: "A Linha NeoSkin™.",
    titleAccent: "Apocalypse 190 • Bunker 150 • Ghost Liquid.",
    copy: "A armadura definitiva para veículos de alta performance, superesportivos e frotas de alta exigência, com corte digital e instalação milimétrica certificada.",
    highlightNumber: "3 Linhas",
    highlightLabel: "APX-190 • BKR-150 • GHT-LIQ",
    specs: [
      { label: "Apocalypse 190", value: "7.5 Mil • TPU Blindado Militar" },
      { label: "Bunker 150", value: "6.0 Mil • TPU Elastomérico Premium" },
      { label: "Ghost Liquid", value: "Nano-Cerâmico Vitrificador 9H" },
    ],
    icon: ShieldCheck,
  },
];

// ----------------------------------------------------
// 4. CERAMIC ARMORING™ SECURITY STORYTELLING DATA
// ----------------------------------------------------
const CERAMIC_ARMORING_LOGO: BrandLogoConfig = {
  prefix: "CERAMIC ARMORING",
  highlight: "",
  suffix: "™",
  subtitle: "BALISTIC SECURITY & STRUCTURAL CERAMIC MULTILAYER SHIELD",
};

const CERAMIC_ARMORING_STAGES: StoryStage[] = [
  {
    id: "armoring-logo",
    range: [0.0, 0.2],
    act: "CERAMIC ARMORING™",
    title: "CERAMIC ARMORING",
    icon: Lock,
  },
  {
    id: "armoring-act-1",
    range: [0.2, 0.4],
    act: "ATO I • DEFESA BALÍSTICA",
    badge: "Blindagem Estrutural & Retenção Balística",
    title: "Blindagem Impenetrável.",
    titleAccent: "Resistência Extrema contra Impactos.",
    copy: "A fusão definitiva entre segurança balística física e rejeição térmica avançada. O Ceramic Armoring™ cria uma barreira molecular multicamada que retém 100% dos fragmentos e suporta tentativas severas de intrusão violenta.",
    highlightNumber: "Class-A",
    highlightLabel: "Certificação Balística & Anti-Intrusão",
    specs: [
      { label: "Retenção", value: "100% Anti-Estilhaçamento" },
      { label: "Composição", value: "Matriz Cerâmica & Polímero Armored" },
      { label: "Garantia", value: "10 Anos Estrutural Homologada" },
    ],
    icon: Shield,
  },
  {
    id: "armoring-act-2",
    range: [0.4, 0.6],
    act: "ATO II • REJEIÇÃO TÉRMICA",
    badge: "Nanocerâmica Ativa sem Perda Óptica",
    title: "Segurança com Conforto.",
    titleAccent: "95% de Rejeição Infravermelha.",
    copy: "Diferente de blindagens convencionais pesadas e escuras, a nanotecnologia cerâmica bloqueia o calor infravermelho de forma massiva, preservando nitidez óptica absoluta de dia e à noite.",
    highlightNumber: "95%",
    highlightLabel: "Bloqueio Infravermelho (IR)",
    specs: [
      { label: "Visão Noturna", value: "Night Vision HD Ultra-Clear" },
      { label: "Conectividade", value: "Zero Interferência Eletromagnética" },
      { label: "Transparência", value: "Alta Transmissão Luminosa" },
    ],
    icon: Zap,
  },
  {
    id: "armoring-act-3",
    range: [0.6, 0.8],
    act: "ATO III • ESCUDO ANTIVANDALISMO",
    badge: "Resistência Mecânica Multiaxial",
    title: "Tempo de Reação.",
    titleAccent: "Barreira Física Inabalável.",
    copy: "Projetado para resistir a golpes contundentes repetidos e impactos violentos em cruzamentos. O polímero de alta densidade dissipa a energia do choque, impedindo o acesso ao interior do veículo.",
    highlightNumber: "FPS 1000+",
    highlightLabel: "Proteção Solar & Mecânica Total",
    specs: [
      { label: "Fixação", value: "Ancoragem Micro-Edge Perimetral" },
      { label: "Resistência", value: "Multi-Impactos em Ponto Único" },
      { label: "Absorção", value: "Dissipação Cinemática Rápida" },
    ],
    icon: Lock,
  },
  {
    id: "armoring-act-4",
    range: [0.8, 1.0],
    act: "ATO IV • A COLEÇÃO ARMORING",
    badge: "Homologação Máxima em Segurança",
    title: "A Linha Ceramic Armoring™.",
    titleAccent: "ArmorShield Elite • Ultra Guard • Tactical Clear.",
    copy: "Homologada para veículos blindados civis, frotas corporativas de segurança e residências de alto padrão por centros técnicos especializados.",
    highlightNumber: "3 Séries",
    highlightLabel: "Elite • Ultra Guard • Tactical",
    specs: [
      { label: "ArmorShield Elite", value: "Blindagem Máxima & IR 98%" },
      { label: "Ultra Guard", value: "Proteção Antivandalismo Urbana" },
      { label: "Tactical Clear", value: "Para-brisas & Visão Tática" },
    ],
    icon: ShieldCheck,
  },
];

export const PageWinf: React.FC<PageWinfProps> = ({ onEnter, onBack }) => {
  const [activeTab, setActiveTab] = useState<"select" | "aerocore" | "neoskin" | "armoring">("select");

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full bg-black text-white selection:bg-white/20">
      {/* Fixed Luxury Section Switcher at Top */}
      <div className="fixed top-6 right-6 sm:top-8 sm:right-12 z-50 flex items-center p-1 bg-black/85 border border-white/20 backdrop-blur-md shadow-2xl overflow-x-auto max-w-[90vw]">
        <button
          onClick={() => {
            setActiveTab("select");
            scrollToSection("section-winf-select");
          }}
          className={`px-3 sm:px-3.5 py-1.5 text-[9px] sm:text-[10px] font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer whitespace-nowrap ${
            activeTab === "select"
              ? "bg-white text-black font-bold shadow-md"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          SELECT™
        </button>
        <button
          onClick={() => {
            setActiveTab("aerocore");
            scrollToSection("section-aerocore");
          }}
          className={`px-3 sm:px-3.5 py-1.5 text-[9px] sm:text-[10px] font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer whitespace-nowrap ${
            activeTab === "aerocore"
              ? "bg-blue-500 text-white font-bold shadow-md"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          AEROCORE™
        </button>
        <button
          onClick={() => {
            setActiveTab("neoskin");
            scrollToSection("section-neoskin");
          }}
          className={`px-3 sm:px-3.5 py-1.5 text-[9px] sm:text-[10px] font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer whitespace-nowrap ${
            activeTab === "neoskin"
              ? "bg-amber-500 text-black font-bold shadow-md"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          NEOSKIN™
        </button>
        <button
          onClick={() => {
            setActiveTab("armoring");
            scrollToSection("section-armoring");
          }}
          className={`px-3 sm:px-3.5 py-1.5 text-[9px] sm:text-[10px] font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer whitespace-nowrap ${
            activeTab === "armoring"
              ? "bg-cyan-400 text-black font-bold shadow-md"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          CERAMIC ARMORING™
        </button>
      </div>

      {/* ---------------------------------------------------- */}
      {/* SECTION 1: WINF SELECT™ ARCHITECTURAL (intro1.mp4)   */}
      {/* ---------------------------------------------------- */}
      <ScrollStorySection
        id="section-winf-select"
        videoSrc="/intro1.mp4"
        brandLogo={WINF_SELECT_LOGO}
        stages={WINF_SELECT_STAGES}
        themeColor="emerald"
        onEnter={onEnter}
        onBack={onBack}
        onNavigateNextSection={() => {
          setActiveTab("aerocore");
          scrollToSection("section-aerocore");
        }}
        nextSectionLabel="Conhecer AeroCore™ Automotivo ↓"
      />

      {/* ---------------------------------------------------- */}
      {/* SECTION 2: AEROCORE™ AUTOMOTIVE (intro2.mp4)         */}
      {/* ---------------------------------------------------- */}
      <ScrollStorySection
        id="section-aerocore"
        videoSrc="/intro2.mp4"
        brandLogo={AEROCORE_LOGO}
        stages={AEROCORE_STAGES}
        themeColor="blue"
        onEnter={onEnter}
        onBack={() => scrollToSection("section-winf-select")}
        onNavigateNextSection={() => {
          setActiveTab("neoskin");
          scrollToSection("section-neoskin");
        }}
        nextSectionLabel="Conhecer NeoSkin™ Armadura PPF ↓"
      />

      {/* ---------------------------------------------------- */}
      {/* SECTION 3: NEOSKIN™ PPF & LIQUID (landing_bg.mp4)    */}
      {/* ---------------------------------------------------- */}
      <ScrollStorySection
        id="section-neoskin"
        videoSrc="/landing_bg.mp4"
        brandLogo={NEOSKIN_LOGO}
        stages={NEOSKIN_STAGES}
        themeColor="amber"
        onEnter={onEnter}
        onBack={() => scrollToSection("section-aerocore")}
        onNavigateNextSection={() => {
          setActiveTab("armoring");
          scrollToSection("section-armoring");
        }}
        nextSectionLabel="Conhecer Ceramic Armoring™ ↓"
      />

      {/* ---------------------------------------------------- */}
      {/* SECTION 4: CERAMIC ARMORING™ (intro1.mp4 / intro2)   */}
      {/* ---------------------------------------------------- */}
      <ScrollStorySection
        id="section-armoring"
        videoSrc="/intro2.mp4"
        brandLogo={CERAMIC_ARMORING_LOGO}
        stages={CERAMIC_ARMORING_STAGES}
        themeColor="cyan"
        onEnter={onEnter}
        onBack={() => scrollToSection("section-neoskin")}
        onNavigateNextSection={() => {
          setActiveTab("select");
          scrollToSection("section-winf-select");
        }}
        nextSectionLabel="Voltar ao Topo (WINF Select™) ↑"
      />
    </div>
  );
};

export default PageWinf;
