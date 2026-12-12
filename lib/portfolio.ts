/**
 * Dados do portfólio.
 *
 * Antes vinham de uma API (Drupal), que foi desativada. Agora são estáticos:
 * as imagens estão em `public/images/portfolio/{sites,projetos}` e os caminhos
 * abaixo são relativos a `public/`.
 *
 * `thumbWidth`/`thumbHeight` são as dimensões reais do arquivo, exigidas pelo
 * next/image. No card a thumb é recortada (object-fit: cover) numa janela de
 * altura fixa, então a proporção não muda o layout da grade.
 *
 * TEXTO PROVISÓRIO: `description` e `technologies` são marcação para substituir.
 * `link` está vazio de propósito — as URLs reais se perderam com a API e não faz
 * sentido inventá-las; o botão "Acesse o site" só aparece quando há link.
 */

export interface PortfolioItem {
  id: string;
  title: string;
  /** Rótulo curto exibido no card (ex.: "Varejo", "App") */
  category: string;
  /** Imagem do card na grade */
  thumb: string;
  thumbWidth: number;
  thumbHeight: number;
  /** Galeria do modal */
  images: string[];
  /** Aceita HTML simples (<p>, <strong>, <a>) — ver estilos em `.modal-content` */
  description: string;
  technologies: string[];
  link: string;
}

const SITES = '/images/portfolio/sites';
const PROJETOS = '/images/portfolio/projetos';

export const portfolioItems: PortfolioItem[] = [
  // Mesma ordem do mockup (v2027); os seis últimos não estavam nele
  {
    id: 'site-assai',
    title: 'Assaí Atacadista',
    category: 'Varejo',
    thumb: `${SITES}/assai-thumb_v2.webp`,
    thumbWidth: 900,
    thumbHeight: 639,
    images: [`${SITES}/assai-1_v2.jpg`],
    description: '<p>Site oficial do Assaí Atacadista, uma das maiores redes de atacarejo do Brasil. Exibe diariamente o catálogo de ofertas, notícias e conteúdos variados. Encontra a loja mais próxima do usuário automaticamente usando geolocalização.</p>',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Drupal'],
    link: 'https://www.assai.com.br/',
  },
  {
    id: 'site-contravencao',
    title: 'Contravenção',
    category: 'E-commerce',
    thumb: `${SITES}/contravencaoA.jpg`,
    thumbWidth: 900,
    thumbHeight: 639,
    images: [`${SITES}/contravencao.jpg`],
    description: '<p>O Contravenção é uma loja online de bonés e acessórios de streetwear. Possui integração com diversos meios de pagamento e Facebook Business para venda de produtos. Neste projeto desenvolvi o conceito da marca e programei a loja.</p>',
    technologies: ['Design', 'HTML', 'CSS', 'JavaScript', 'PHP', 'WordPress'],
    link: 'https://contravencao.com/',
  },
  {
    id: 'site-saturnv',
    title: 'Saturn V',
    category: 'Scrollytelling',
    thumb: `${SITES}/saturnv-thumb.webp`,
    thumbWidth: 900,
    thumbHeight: 639,
    images: [`${SITES}/saturnv-1.webp`, `${SITES}/saturnv-2.webp`, `${SITES}/saturnv-3.webp`, `${SITES}/saturnv-4.webp`],
    description: '<p>A história do lançamento do foguete Saturn V contada em forma de <strong>scrollytelling</strong>. São 12 capítulos de scroll, do pré-amanhecer na Plataforma até a amerissagem no Pacífico, enquanto uma cena 3D em tempo real acompanha a história. </p>',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://ecwd.cloud/saturnv/',
  },
  {
    id: 'site-retail',
    title: 'Retail Media Assaí',
    category: 'Portal',
    thumb: `${SITES}/retail-thumb_v2.webp`,
    thumbWidth: 900,
    thumbHeight: 639,
    images: [`${SITES}/retail-1_v2.png`],
    description: '<p>Criação de portal para comercialização de espaços publicitários dentro das lojas do Assaí Atacadista.</p>',
    technologies: ['Design', 'HTML', 'CSS', 'JavaScript', 'PHP', 'Drupal'],
    link: 'https://megamidiagroup.com.br/retailmedia10/',
  },
  {
    id: 'site-fort',
    title: 'Fort Atacadista',
    category: 'Varejo',
    thumb: `${SITES}/fort-thumb_v2.webp`,
    thumbWidth: 900,
    thumbHeight: 639,
    images: [`${SITES}/fort-1_v2.png`],
    description: '<p>Site para a ação promocional <b>Amigo Todo Dia</b> do Fort Atacadista. O site conta com área exclusiva para clientes, formulário integrado com o CRM do Fort, além de notícias voltadas para diferentes atividades de comércio.</p>',
    technologies: ['Design', 'HTML', 'CSS', 'JavaScript', 'PHP', 'WordPress'],
    link: 'https://www.amigotododia.com.br/',
  },
  {
    id: 'site-psicodelia',
    title: 'Psicodelia',
    category: 'E-commerce',
    thumb: `${SITES}/psicodelia-thumb2_v2.webp`,
    thumbWidth: 900,
    thumbHeight: 639,
    images: [`${SITES}/psicodelia-1_v2.jpg`, `${SITES}/psicodelia-2_v2.jpg`],
    description: '<p>O Psicodelia é um site de notícias sobre música eletrônica e loja de produtos como camisetas, canecas e acessórios. Criei a <b>identidade visual</b>, <b>layout</b> e desenvolvi o site em <b>WordPress</b> e <b>WooCommerce</b>.</p>',
    technologies: ['Identidade Visual', 'Design', 'HTML', 'CSS', 'JavaScript', 'PHP', 'WordPress', 'WooCommerce'],
    link: 'https://psicodelia.org/',
  },
  {
    id: 'site-oceanico',
    title: 'Conteúdo Oceânico',
    category: 'Site institucional',
    thumb: `${SITES}/oceanico.jpg`,
    thumbWidth: 900,
    thumbHeight: 639,
    images: [`${SITES}/oceanico.jpg`],
    description: '<p>Site para promoção de curso sobre produção de conteúdos longos usando IA. Um método editorial para especialistas, profissionais liberais e comunicadores de marca transformarem conhecimento em conteúdo longo.</p>',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://www.conteudooceanico.com.br/',
  },
  {
    id: 'site-dhlaw',
    title: 'DH Law',
    category: 'Site institucional',
    thumb: `${SITES}/dhlaw-thumb_v2.webp`,
    thumbWidth: 900,
    thumbHeight: 639,
    images: [`${SITES}/dhlaw-1_v2.png`],
    description: '<p>Site para o escritório de advocacia DH Law. Feito em <b>WordPress</b>, possui versões em <b>inglês e português</b>, <b>área exclusiva para clientes</b> e outras informações como equipe, áreas de atuação, contato e um blog com notícias e artigos sobre direito.</p>',
    technologies: ['Design', 'HTML', 'CSS', 'JavaScript', 'PHP', 'WordPress'],
    link: 'https://dhlaw.com.br/',
  },
  {
    id: 'detail',
    title: 'Casa das Capotas',
    category: 'Site institucional',
    // thumb e interna são o mesmo arquivo
    thumb: `${SITES}/detail-thumb_v2.webp`,
    thumbWidth: 500,
    thumbHeight: 355,
    images: [`${SITES}/detail-1_v2.jpg`],
    description: '<p>Site institucional para a empresa de estética automotiva <b>Detail - Casa das Capotas</b>. Feito em Next.js integrado com WordPress, o site contém toda a gama de serviços e especificações de produtos vendidos pela empresa.</p>',
    technologies: ['Design', 'Next.js', 'WordPress'],
    link: 'https://eliel.dev/detail/',
  },
  {
    id: 'site-task',
    title: 'Task List',
    category: 'App',
    // thumb e interna são o mesmo arquivo
    thumb: `${SITES}/task-thumb2_v2.webp`,
    thumbWidth: 900,
    thumbHeight: 639,
    images: [`${SITES}/task-1_v2.jpg`, `${SITES}/task-2_v2.jpg`],
    description: '<p>Landing page para o lançamento do Task List, um app para gerenciamento de tarefas e equipes de reposição de produtos em supermercados. Além de programar a página, também criei a <b>identidade visual</b> e <b>layout</b>.</p>',
    technologies: ['Identidade Visual', 'Design', 'HTML', 'CSS', 'JavaScript'],
    link: 'https://ecwd.cloud/task/',
  },
  {
    id: 'site-fora',
    title: 'Fora dos Autos',
    category: 'Site editorial',
    thumb: `${SITES}/fora-thumb_v2.webp`,
    thumbWidth: 900,
    thumbHeight: 639,
    images: [`${SITES}/fora-1_v2.png`],
    description: '<p>Landing page para divulgação do programa <b>Fora dos Autos</b> da <b>Gazeta do Povo</b>. Possui campo para captação de leads e integração com o CRM do jornal.</p>',
    technologies: ['Design', 'HTML', 'CSS', 'JavaScript'],
    link: 'https://especiais.gazetadopovo.com.br/lp/fora-dos-autos/',
  },
  {
    id: 'projeto-chat',
    title: 'Chatbot + IA',
    category: 'Inteligência artificial',
    thumb: `${PROJETOS}/chat-thumb_v2.jpg`,
    thumbWidth: 500,
    thumbHeight: 355,
    images: [`${PROJETOS}/chat-1_v2.jpg`],
    description: '<p>Chatbot integrado com a API do ChatGPT e banco de dados do cliente, desenvolvido para responder perguntas específicas sobre casas e apartamentos comercializados por uma imobiliária.</p>',
    technologies: ['N8N', 'ChatGPT', 'React'],
    link: 'https://ecwd.cloud/chatbot/',
  },
  {
    id: 'site-churrasco',
    title: 'Churrasco Assaí',
    category: 'Hotsite',
    thumb: `${SITES}/churrasco-thumb_v2.webp`,
    thumbWidth: 900,
    thumbHeight: 639,
    images: [`${SITES}/churrasco-1_v2.jpg`],
    description: '<p>Site para ação promocional do setor de carnes do Assaí Atacadista. Além do conteúdo com receitas e dicas de churrasco, conta com um "Churrascômetro", um app para calcular a quantidade de carne, bebidas e outros produtos necessários para um churrasco.</p>',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Vue.js', 'WordPress'],
    link: 'https://www.assai.com.br/churrascoassai/',
  },
  {
    id: 'site-pura',
    title: 'Pura Web',
    category: 'Site institucional',
    thumb: `${SITES}/pura-thumb_v2.webp`,
    thumbWidth: 900,
    thumbHeight: 639,
    images: [`${SITES}/pura-1_v2.jpg`, `${SITES}/pura-3_v2.jpg`],
    description: '<p>Landing page para a agência de marketing digital Pura Web. O objetivo foi destacar o serviço de sites rápidos e de baixo custo. Criei a <b>identidade visual</b>, <b>layout</b> e desenvolvi o site em <b>Next.js</b>.</p>',
    technologies: ['Identidade Visual', 'Design', 'Next.js'],
    link: 'https://puraweb.com.br/',
  },
  {
    id: 'site-mcdonalds',
    title: "McDonald's",
    category: 'Campanha',
    // thumb e interna são o mesmo arquivo, então a galeria tem uma imagem só
    thumb: `${SITES}/mcdonalds-thumb_v2.jpg`,
    thumbWidth: 1231,
    thumbHeight: 874,
    images: [`${SITES}/mcdonalds-thumb_v2.jpg`],
    description: '<p>Exemplo de display animado feito para o McDonald\'s. A partir de um arquivo de Photoshop, a tela é desenvolvida usando JavaScript e integrada ao sistema de controle de preços e produtos da loja.</p>',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://ecwd.cloud/mcd/',
  },
  {
    id: 'projeto-hublink',
    title: 'HubLink',
    category: 'App',
    thumb: `${PROJETOS}/hublink-thumb_v2.jpg`,
    thumbWidth: 500,
    thumbHeight: 355,
    images: [`${PROJETOS}/hublink-1_v2.jpg`],
    description: '<p>O HubLink surgiu para ser uma alternativa a sistemas como o Linktree. Funciona como um agregador de links, porém com uma interface mais amigável e mais possibilidades de design na página.</p>',
    technologies: ['Design', 'React', 'Node.js', 'Prisma', 'MySQL'],
    link: 'https://hublink.ecwd.cloud/',
  },
  {
    id: 'projeto-safe',
    title: 'Safe',
    category: 'App',
    thumb: `${PROJETOS}/safe-1_v2.jpg`,
    thumbWidth: 1332,
    thumbHeight: 899,
    images: [`${PROJETOS}/safe-2_v2.jpg`, `${PROJETOS}/safe-3_v2.jpg`],
    description: '<p>Sistema de gerenciamento de senhas de múltiplos sites e usuários com criptografia de ponta a ponta.</p>',
    technologies: ['React', 'Node.js', 'Prisma', 'MySQL'],
    link: 'https://safe.ecwd.cloud/',
  },
  {
    id: 'projeto-scriby',
    title: 'Scriby',
    category: 'App',
    thumb: `${PROJETOS}/scriby-1_v2.jpg`,
    thumbWidth: 1080,
    thumbHeight: 740,
    images: [`${PROJETOS}/scriby-2_v2.jpg`, `${PROJETOS}/scriby-3_v2.jpg`, `${PROJETOS}/scriby-4_v2.jpg`, `${PROJETOS}/scriby-thumb_v2.jpg`],
    description: '<p>O Scriby é um projeto de <b>CMS</b> integrado com <b>IA</b> e agregador de feeds de notícias. Em poucos cliques, o usuário consegue transformar a notícia de um site concorrente em um conteúdo totalmente novo e original usando IA. Na ausência de pautas, o sistema também disponibiliza uma janela de chat com IA para geração de conteúdo.</p>',
    technologies: ['Identidade Visual', 'Design', 'React', 'Node.js', 'Prisma', 'MySQL', 'OpenAI'],
    link: '',
  },
];
