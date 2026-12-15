// Dados de cada curso. As três páginas compartilham o mesmo template
// (components/CoursePage.tsx); só muda o conteúdo definido aqui.

import type { IconKey } from '@/components/icons';

export type CredIconKey = IconKey;
export type LearnIconKey = IconKey;

export interface Credibility {
  icon: CredIconKey;
  text: string;
}

export interface LearnCard {
  icon: LearnIconKey;
  title: string;
  text: string;
}

export interface StatCard {
  icon: IconKey;
  value: string;
  label: string;
}

export interface StepCard {
  label: string;
  value: string;
  desc: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Foto {
  src: string;
  alt: string;
  /** Dimensões reais, para reservar espaço (sem salto de layout). */
  w: number;
  h: number;
}

export interface Lote {
  label: string;
  preco: string;
  esgotado?: boolean;
  nota?: string;
}

/**
 * Oferta de Black Friday. Enquanto estiver no prazo, a página troca para o
 * tema escuro e mostra contagem regressiva; depois de `fim` volta sozinha
 * ao layout normal (nada a remover no dia seguinte).
 */
export interface BlackFriday {
  /** Selo curto: "70% de desconto". */
  selo: string;
  /** Prazo em texto: "Somente neste feriado · 19/11". */
  prazo: string;
  /** ISO com fuso (-03:00). Antes dele a contagem mostra "Começa em". */
  inicio?: string;
  /** ISO com fuso (-03:00). Depois dele a oferta some. */
  fim: string;
  precoDe?: string;
  precoPor: string;
  precoNota: string;
  /** Escada de lotes (o atual é o que não está esgotado). */
  lotes?: Lote[];
  /** O que está incluso, em lista de checagem. */
  inclui: string[];
}

export interface Course {
  /** Segmento da rota ('' = página inicial). */
  slug: string;
  /** Nome usado nas mensagens de WhatsApp. */
  courseName: string;
  meta: { title: string; description: string };
  hero: {
    badge: string;
    titlePre: string;
    titleHighlight: string;
    titlePost: string;
    paragraph: string;
    chips?: string[];
    /** Foto real do equipamento; quando ausente, mostra um slot pontilhado. */
    image?: { src: string; alt: string };
    imagePlaceholder: string;
  };
  credibility: Credibility[];
  learn: { intro: string; cards: LearnCard[] };
  market: {
    kicker: string;
    titlePre: string;
    titleHighlight: string;
    titlePost: string;
    paragraph: string;
    sectors: string[];
    stats: StatCard[];
  };
  steps: StepCard[];
  investimento: { intro: string; preco: string; precoDetalhe: string };
  testimonials: Testimonial[];
  faqs: Faq[];
  /** Fotos reais das turmas. */
  galeria?: { kicker: string; titulo: string; fotos: Foto[] };
  /** Banner da campanha no topo da página (clicável, leva à ficha). */
  banner?: Foto;
  /** Esconde o endereço no rodapé. */
  semEndereco?: boolean;
  /** Vídeo vertical (9:16) do curso, logo depois do topo. */
  video?: { src: string; poster: string; titulo: string; texto: string };
  blackFriday?: BlackFriday;
}

export const maquinasPesadas: Course = {
  slug: '',
  courseName: 'Curso de Operador de Máquinas Pesadas',
  meta: {
    title: 'Curso de Operador de Máquinas Pesadas | Instituto Top',
    description:
      'Aprenda a operar retroescavadeira, escavadeira hidráulica e pá carregadeira. Teoria online e prática de verdade em Santa Cruz do Sul. Certificado válido em todo o Brasil.',
  },
  hero: {
    badge: 'Aniversário de 16 anos · 16 vagas em dezembro',
    titlePre: 'Aprenda a operar as ',
    titleHighlight: '3 máquinas',
    titlePost: ' que pagam os melhores salários da obra',
    paragraph:
      'Retroescavadeira, escavadeira hidráulica e pá carregadeira. Teoria online no seu ritmo e horas de máquina de verdade no campo.',
    chips: ['Retroescavadeira', 'Escavadeira hidráulica', 'Pá carregadeira'],
    image: { src: '/assets/maquinas-pesadas-hero.jpg', alt: 'Máquinas pesadas em operação' },
    imagePlaceholder: 'Foto: máquina pesada em operação',
  },
  credibility: [
    { icon: 'medal', text: 'Certificado válido em todo o Brasil' },
    { icon: 'shield-check', text: 'Treinamento conforme a NR-12' },
    { icon: 'user', text: 'Instrutores com anos de operação' },
    { icon: 'backhoe', text: 'Prática em 3 máquinas' },
  ],
  learn: {
    intro:
      'Do primeiro comando à manobra fina. Você sai daqui operando as 3 máquinas.',
    cards: [
      {
        icon: 'wheel',
        title: 'Operação segura',
        text: 'Comandos, manobras, escavação e carregamento com técnica e segurança.',
      },
      {
        icon: 'clipboard',
        title: 'Inspeção do equipamento',
        text: 'Checklist diário, sistemas hidráulicos, lubrificação e identificação de falhas antes de operar.',
      },
      {
        icon: 'gavel',
        title: 'Legislação e normas',
        text: 'NR-12 e normas de segurança no canteiro, responsabilidades do operador e documentação.',
      },
      {
        icon: 'backhoe',
        title: 'Prática em campo',
        text: 'Horas de máquina nas 3 máquinas, com instrutor ao lado, simulando situações reais de obra.',
      },
    ],
  },
  market: {
    kicker: 'Mercado de trabalho',
    titlePre: 'Onde tem obra, ',
    titleHighlight: 'tem vaga',
    titlePost: '',
    paragraph:
      'Obra nenhuma para por falta de serviço. Para por falta de operador. E quem opera mais de uma máquina escolhe onde vai trabalhar.',
    sectors: [
      'Construção pesada',
      'Terraplenagem',
      'Mineração',
      'Agronegócio',
      'Prefeituras e obras públicas',
    ],
    stats: [
      {
        icon: 'cash',
        value: 'R$ 2.800 a R$ 5.000',
        label: 'média para operadores, fora diárias, adicionais e horas extras',
      },
      {
        icon: 'backhoe',
        value: '3 máquinas',
        label: 'um só curso, três portas de entrada no mercado',
      },
      {
        icon: 'user-search',
        value: 'Falta de operadores',
        label:
          'construtoras e empresas de terraplenagem relatam escassez de operadores certificados na região',
      },
    ],
  },
  steps: [
    {
      label: 'Carga horária',
      value: '40 horas',
      desc: 'Teoria e prática nas 3 máquinas, em horários que cabem na sua rotina.',
    },
    {
      label: 'Modalidade',
      value: 'Híbrido',
      desc: 'Teoria online no seu ritmo e prática presencial em Santa Cruz do Sul.',
    },
    {
      label: 'Certificado',
      value: 'Imediato',
      desc: 'Emitido na conclusão, válido em todo o Brasil, com as 3 máquinas discriminadas.',
    },
    {
      label: 'Pré-requisitos',
      value: '18 anos +',
      desc: 'Documento com foto e saber ler e escrever. Não precisa de experiência.',
    },
  ],
  investimento: {
    intro:
      'Curso das 3 máquinas, com material, horas de prática e certificado. Sem taxa escondida.',
    preco: 'R$ 990,00',
    precoDetalhe: 'preço de aniversário para as 3 máquinas · 16 vagas em dezembro',
  },
  testimonials: [
    {
      quote:
        'Trabalhava de servente. Hoje opero retroescavadeira numa empresa de terraplenagem e tiro quase o dobro do que ganhava.',
      name: 'Rodrigo Machado',
      role: 'Operador de retroescavadeira',
    },
    {
      quote:
        'O diferencial é praticar em todas as máquinas. Na entrevista falei que operava escavadeira e pá carregadeira. Me contrataram na hora.',
      name: 'Vanderlei Costa',
      role: 'Operador de máquinas · Construção pesada',
    },
    {
      quote:
        'Fiz pensando no agro. Hoje opero pá carregadeira na cooperativa e ainda pego diária de retroescavadeira no fim de semana.',
      name: 'Marcos Antônio Ruas',
      role: 'Operador · Agroindústria',
    },
  ],
  faqs: [
    {
      q: 'O certificado é reconhecido?',
      a: 'Sim. O certificado é emitido conforme as normas de segurança aplicáveis, com as 3 máquinas discriminadas, e é válido em todo o território nacional.',
    },
    {
      q: 'Preciso ter experiência para fazer o curso?',
      a: 'Não. O curso começa do zero: você aprende toda a teoria e pratica em cada máquina com acompanhamento do instrutor.',
    },
    {
      q: 'Quanto tempo dura o curso?',
      a: 'São 40 horas no total, no formato híbrido: teoria online no seu ritmo e prática presencial em Santa Cruz do Sul.',
    },
    {
      q: 'Tem aula prática em todas as máquinas?',
      a: 'Sim. Você pratica na retroescavadeira, na escavadeira hidráulica e na pá carregadeira, em ambiente controlado.',
    },
    {
      q: 'Posso fazer a inscrição pelo WhatsApp?',
      a: 'Pode. Se preferir, chame a gente no WhatsApp que enviamos a ficha de inscrição por lá.',
    },
    {
      q: 'Preciso de CNH?',
      a: 'Para operar dentro de canteiros e áreas privadas, o certificado de treinamento é suficiente. A CNH só é exigida quando a máquina circula por vias públicas.',
    },
    {
      q: 'O certificado tem validade?',
      a: 'A boa prática do mercado é fazer a reciclagem periódica (em geral a cada 1 a 2 anos, conforme a política da empresa). Avisamos você quando for a hora.',
    },
  ],
  video: {
    src: '/assets/videos/maquinas.mp4',
    poster: '/assets/videos/maquinas.jpg',
    titulo: 'Conheça as máquinas do curso',
    texto: 'Veja de perto a retroescavadeira, a escavadeira hidráulica e a pá carregadeira.',
  },
  banner: {
    src: '/assets/banner-aniversario.jpg',
    alt: 'Curso de Máquinas Pesadas: retroescavadeira, escavadeira e pá carregadeira por apenas R$ 990,00. Mês de aniversário de 16 anos, 16 vagas',
    w: 1600,
    h: 901,
  },
  galeria: {
    kicker: 'Fotos reais',
    titulo: 'Nossas turmas no campo',
    fotos: [
      { src: '/assets/turmas/maquinas-1.jpg', alt: 'Turma formada de operadores ao lado de escavadeira e retroescavadeira', w: 1600, h: 900 },
      { src: '/assets/turmas/maquinas-2.jpg', alt: 'Aluno operando retroescavadeira no campo', w: 900, h: 1600 },
      { src: '/assets/turmas/maquinas-3.jpg', alt: 'Aluno escavando com retroescavadeira durante a aula prática', w: 1600, h: 900 },
      { src: '/assets/turmas/maquinas-4.jpg', alt: 'Aluno operando escavadeira hidráulica', w: 1600, h: 900 },
      { src: '/assets/turmas/maquinas-5.jpg', alt: 'Aluno na retroescavadeira com as sapatas apoiadas', w: 900, h: 1600 },
      { src: '/assets/turmas/maquinas-6.jpg', alt: 'Aluno operando a lança da retroescavadeira', w: 900, h: 1600 },
      { src: '/assets/turmas/maquinas-7.jpg', alt: 'Instrutor explicando a operação para a turma no campo', w: 1600, h: 900 },
    ],
  },
};

export const empilhadeira: Course = {
  slug: 'empilhadeira',
  courseName: 'Curso de Operador de Empilhadeira (NR-11)',
  meta: {
    title: 'Curso de Operador de Empilhadeira (NR-11) | Instituto Top',
    description:
      'Certificação NR-11 para operar empilhadeira. Teoria online, prática de verdade na máquina e certificado aceito em qualquer empresa do país. Do zero ao operador em 20 horas, em Santa Cruz do Sul.',
  },
  hero: {
    badge: 'Aniversário de 16 anos · 16 vagas em dezembro',
    titlePre: 'Opere empilhadeira com ',
    titleHighlight: 'certificado NR-11',
    titlePost: ' e entre na frente da fila das vagas',
    paragraph:
      'Teoria online no seu ritmo, prática de verdade na máquina e certificado aceito em qualquer empresa do país. Do zero ao operador em 20 horas.',
    image: { src: '/assets/empilhadeira-hero.jpg', alt: 'Empilhadeira em operação' },
    imagePlaceholder: 'Foto: empilhadeira em operação',
  },
  credibility: [
    { icon: 'medal', text: 'Certificado válido em todo o Brasil' },
    { icon: 'shield-check', text: 'Conforme a NR-11' },
    { icon: 'user', text: 'Instrutores com anos de operação' },
    { icon: 'forklift', text: 'Aulas práticas de verdade' },
  ],
  learn: {
    intro:
      'Nada de enrolação. Só o que você precisa dominar para operar bem e passar em qualquer avaliação de empresa.',
    cards: [
      {
        icon: 'wheel',
        title: 'Operação segura',
        text: 'Técnicas de condução, movimentação e empilhamento de cargas, estabilidade e prevenção de acidentes.',
      },
      {
        icon: 'clipboard',
        title: 'Inspeção do equipamento',
        text: 'Checklist diário, itens de segurança, manutenção preventiva e quando não operar a máquina.',
      },
      {
        icon: 'gavel',
        title: 'Legislação e NR-11',
        text: 'O que a norma exige, responsabilidades do operador, sinalização e documentação obrigatória.',
      },
      {
        icon: 'forklift',
        title: 'Prática em campo',
        text: 'Manobras reais com empilhadeira, acompanhado de instrutor, em ambiente controlado.',
      },
    ],
  },
  market: {
    kicker: 'Mercado de trabalho',
    titlePre: 'Um mercado que ',
    titleHighlight: 'não para de contratar',
    titlePost: '',
    paragraph:
      'Todo galpão, obra e indústria precisa de gente certificada na empilhadeira. A NR-11 exige treinamento, e a empresa só pode colocar na máquina quem tem o certificado. Quem tem, sai na frente.',
    sectors: [
      'Logística',
      'Construção civil',
      'Indústria',
      'Atacado e distribuição',
      'Agroindústria',
    ],
    stats: [
      {
        icon: 'cash',
        value: 'R$ 2.200 a R$ 3.800',
        label: 'média para operadores, fora adicionais e horas extras',
      },
      {
        icon: 'trending-up',
        value: 'Alta demanda',
        label: 'vagas constantes em centros de distribuição da região',
      },
      {
        icon: 'certificate',
        value: 'Certificação obrigatória',
        label:
          'a NR-11 exige treinamento para operar empilhadeira. Sem certificado, a empresa nem pode contratar',
      },
    ],
  },
  steps: [
    {
      label: 'Carga horária',
      value: '20 horas',
      desc: 'Teoria e prática, com turmas em horários que cabem na sua rotina.',
    },
    {
      label: 'Modalidade',
      value: 'Híbrido',
      desc: 'Teoria online no seu ritmo e prática presencial em Santa Cruz do Sul.',
    },
    {
      label: 'Certificado',
      value: 'Imediato',
      desc: 'Emitido na conclusão, válido em todo o Brasil conforme a NR-11.',
    },
    {
      label: 'Pré-requisitos',
      value: '18 anos +',
      desc: 'Documento com foto e saber ler e escrever. Não precisa de experiência.',
    },
  ],
  investimento: {
    intro: 'Tudo incluso: material, horas de prática e certificado. Sem taxa escondida.',
    preco: 'Matrícula R$ 150,00',
    precoDetalhe:
      'Pague somente a matrícula e reserve sua vaga com 30% de desconto.',
  },
  testimonials: [
    {
      quote:
        'Fiz o curso num fim de semana e em menos de um mês já estava puxando carga num centro de distribuição. A prática faz toda a diferença.',
      name: 'Jonas Ferreira',
      role: 'Operador de empilhadeira · Logística',
    },
    {
      quote:
        'Nunca tinha sentado numa empilhadeira. Os instrutores têm paciência de ensinar do zero e o certificado saiu no mesmo dia.',
      name: 'Ana Paula Souza',
      role: 'Auxiliar de expedição',
    },
    {
      quote:
        'A empresa pedia a NR-11 para me promover. Fiz o curso no Instituto Top e no mês seguinte já estava no cargo novo, com aumento.',
      name: 'Carlos Eduardo Lima',
      role: 'Almoxarife · Indústria',
    },
  ],
  faqs: [
    {
      q: 'O certificado é reconhecido?',
      a: 'Sim. O certificado é emitido conforme a NR-11 e válido em todo o território nacional, aceito por empresas de todos os portes.',
    },
    {
      q: 'Preciso ter experiência para fazer o curso?',
      a: 'Não. O curso começa do zero: você aprende toda a teoria e pratica na máquina com acompanhamento do instrutor.',
    },
    {
      q: 'Quanto tempo dura o curso?',
      a: 'São 20 horas no total, no formato híbrido: teoria online no seu ritmo e prática presencial em Santa Cruz do Sul.',
    },
    {
      q: 'Tem aula prática de verdade?',
      a: 'Sim. A parte prática é feita presencialmente, operando a empilhadeira em ambiente controlado, com instrutor ao lado.',
    },
    {
      q: 'Preciso de CNH para operar empilhadeira?',
      a: 'Não. Para operar empilhadeira dentro de áreas privadas (galpões, pátios, indústrias) basta o certificado de treinamento conforme a NR-11.',
    },
    {
      q: 'Posso fazer a inscrição pelo WhatsApp?',
      a: 'Pode. Se preferir, chame a gente no WhatsApp que enviamos a ficha de inscrição por lá.',
    },
    {
      q: 'O certificado tem validade?',
      a: 'A boa prática do mercado é fazer a reciclagem periódica (em geral a cada 1 a 2 anos, conforme a política da empresa). Avisamos você quando for a hora.',
    },
  ],
  video: {
    src: '/assets/videos/empilhadeira.mp4',
    poster: '/assets/videos/empilhadeira.jpg',
    titulo: 'Seja operador de empilhadeira',
    texto: 'Uma das profissões que mais empregam no Vale do Rio Pardo: metalúrgicas, fumageiras, atacados e supermercados.',
  },
  banner: {
    src: '/assets/banner-empilhadeira.webp',
    alt: 'Curso de Empilhadeira: de R$ 1.350,00 por apenas R$ 565,00. Mês de aniversário de 16 anos, 16 vagas',
    w: 1448,
    h: 1086,
  },
  galeria: {
    kicker: 'Fotos reais',
    titulo: 'Turmas formadas na empilhadeira',
    fotos: [
      { src: '/assets/turmas/empilhadeira-1.jpg', alt: 'Aluno formado segurando o certificado ao lado da empilhadeira', w: 1200, h: 1600 },
      { src: '/assets/turmas/empilhadeira-2.jpg', alt: 'Aluno operando empilhadeira na aula prática', w: 1200, h: 1600 },
      { src: '/assets/turmas/empilhadeira-3.jpg', alt: 'Aluno manobrando empilhadeira entre os cones', w: 1200, h: 1600 },
      { src: '/assets/turmas/empilhadeira-4.jpg', alt: 'Turma formada com certificados em mãos', w: 1200, h: 1600 },
      { src: '/assets/turmas/empilhadeira-5.jpg', alt: 'Aluno conduzindo a empilhadeira no pátio', w: 1200, h: 1600 },
    ],
  },
};

// Combo: herda de máquinas pesadas o que vale para os dois. Banner e vídeo ficam
// de fora de propósito, porque falam no preço de R$ 990,00 do curso de 3 máquinas.
export const comboMaquinas: Course = {
  ...maquinasPesadas,
  slug: 'combo-maquinas',
  courseName: 'Combo de Máquinas Pesadas',
  meta: {
    title: 'Combo de Máquinas Pesadas | Instituto Top',
    description:
      'Combo de Máquinas Pesadas: pague somente a matrícula de R$ 250,00 e reserve sua vaga com 50% de desconto. Teoria online e prática de verdade em Santa Cruz do Sul.',
  },
  hero: {
    badge: 'Para operadores e empresas · Santa Cruz do Sul',
    titlePre: 'Combo de ',
    titleHighlight: 'máquinas pesadas',
    titlePost: ' com 50% de desconto',
    paragraph:
      'A formação completa para quem quer operar mais de uma máquina e para empresas que precisam qualificar a equipe. Teoria online e horas de máquina de verdade no campo.',
    image: maquinasPesadas.hero.image,
    imagePlaceholder: maquinasPesadas.hero.imagePlaceholder,
  },
  credibility: [...maquinasPesadas.credibility.slice(0, 3), { icon: 'backhoe', text: 'Prática em várias máquinas' }],
  learn: {
    intro: 'Do primeiro comando à manobra fina, com a mesma técnica em todas as máquinas do combo.',
    cards: [
      ...maquinasPesadas.learn.cards.slice(0, 3),
      {
        icon: 'backhoe',
        title: 'Prática em campo',
        text: 'Horas de máquina com instrutor ao lado, simulando situações reais de obra.',
      },
    ],
  },
  market: {
    ...maquinasPesadas.market,
    stats: [
      maquinasPesadas.market.stats[0],
      {
        icon: 'backhoe',
        value: 'Várias máquinas',
        label: 'um só combo, mais portas de entrada no mercado',
      },
      maquinasPesadas.market.stats[2],
    ],
  },
  steps: [
    {
      label: 'Carga horária',
      value: 'Sob consulta',
      desc: 'Teoria e prática conforme as máquinas do combo. Consulte no WhatsApp.',
    },
    maquinasPesadas.steps[1],
    {
      label: 'Certificado',
      value: 'Imediato',
      desc: 'Emitido na conclusão, válido em todo o Brasil, com as máquinas discriminadas.',
    },
    maquinasPesadas.steps[3],
  ],
  investimento: {
    intro: 'Combo completo, com material, horas de prática e certificado. Sem taxa escondida.',
    preco: 'Matrícula R$ 250,00',
    precoDetalhe: 'Pague somente a matrícula e reserve sua vaga com 50% de desconto nas condições Visa, Master e Elo.',
  },
  semEndereco: true,
  testimonials: [],
  faqs: [
    {
      q: 'Quais máquinas fazem parte do combo?',
      a: 'Chame a gente no WhatsApp que enviamos a lista completa das máquinas e as datas das próximas turmas.',
    },
    {
      q: 'Minha empresa pode contratar o combo para a equipe?',
      a: 'Pode. Fale com a gente no WhatsApp e informe quantos operadores quer qualificar.',
    },
    {
      q: 'O certificado é reconhecido?',
      a: 'Sim. O certificado é emitido conforme as normas de segurança aplicáveis, com as máquinas discriminadas, e é válido em todo o território nacional.',
    },
    maquinasPesadas.faqs[1],
    ...maquinasPesadas.faqs.slice(4),
  ],
  video: undefined,
  banner: undefined,
};

/** Nomes de todos os cursos, para o campo "Nome do curso" da ficha. */
export const NOMES_DOS_CURSOS = [maquinasPesadas, empilhadeira, comboMaquinas].map(
  (c) => c.courseName,
);
