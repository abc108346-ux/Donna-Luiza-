const logoImg = 'https://i.postimg.cc/ry7B6fwz/images-(22).jpg';
const ambienteImg = 'https://i.postimg.cc/MZgCk9pn/unnamed-(32).webp';
const buffetImg = 'https://i.postimg.cc/rphHfJP3/unnamed-(33).webp';
const pizzaCatupiryImg = 'https://i.postimg.cc/NGZ3hdj9/unnamed-(34).webp';
const pizzaPortuguesaImg = 'https://i.postimg.cc/0Nt4Vf41/Save-Clip-App-670918888-18575762368024547-5504441871545006792-n.jpg';
const pizzaPestoImg = 'https://i.postimg.cc/N0Nnd4zn/Save-Clip-App-688663948-18575762317024547-6543779968842202614-n.jpg';
const sobremesaImg = 'https://i.postimg.cc/fbHP8KPh/Save-Clip-App-671844152-18575762422024547-830584837325622483-n.jpg';
const pizzaSaladaImg = 'https://i.postimg.cc/R0PYgRDk/Save-Clip-App-696621343-18575762338024547-2724351213962019930-n.jpg';

import { MenuItem, Review, GalleryItem } from '../types';

export const RESTAURANT_IMAGES = {
  logo: logoImg,
  ambiente: ambienteImg,
  buffet: buffetImg,
  pizzaCatupiry: pizzaCatupiryImg,
  pizzaPortuguesa: pizzaPortuguesaImg,
  pizzaPesto: pizzaPestoImg,
  sobremesa: sobremesaImg,
  pizzaSalada: pizzaSaladaImg,
};

export const RESTAURANT_INFO = {
  name: "Donna Luíza Restaurante e Pizzaria",
  tagline: "O lugar ideal para aproveitar um buffet completo no almoço e um delicioso rodízio de pizzas à noite.",
  location: "Lindóia Shopping",
  address: "Avenida Assis Brasil, 3522 – 2º Piso – Loja 221",
  city: "Porto Alegre – RS",
  phone: "(51) 3019-2332",
  phoneRaw: "555130192332",
  whatsapp: "(51) 3019-2332",
  whatsappRaw: "555130192332",
  instagram: "@restaurantedonnaluiza",
  instagramUrl: "https://www.instagram.com/restaurantedonnaluiza",
  mapsUrl: "https://maps.google.com/?q=Donna+Luiza+Restaurante+Pizzaria+Lindoia+Shopping+Porto+Alegre",
  googleRating: 4.5,
  googleReviewCount: 3700,
  pricing: {
    rodizio: {
      weekday: { label: "Segunda a Quinta-feira", price: 52.90 },
      weekend: { label: "Sexta-feira, Sábado e Feriados", price: 62.90 }
    },
    buffet: {
      weekday: { label: "Segunda a Sexta-feira (exceto feriados)", freePrice: 41.90, weightPrice: 9.79 },
      weekend: { label: "Sábado, Domingo e Feriados", freePrice: 55.90, weightPrice: 10.79 }
    }
  },
  hours: {
    lunch: "Segunda a Domingo, das 11h30 às 15h",
    dinner: "Segunda a Sábado, das 18h30 às 22h"
  }
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Ambiente Interno Confortável',
    category: 'ambiente',
    src: ambienteImg,
    alt: 'Ambiente interno do Donna Luíza Restaurante e Pizzaria no Lindóia Shopping',
    caption: 'Espaço climatizado, acolhedor e perfeito para refeições em família e grupos.'
  },
  {
    id: 'g2',
    title: 'Buffet de Saladas e Pratos Quentes',
    category: 'buffet',
    src: buffetImg,
    alt: 'Buffet de almoço completo com saladas variadas e pratos selecionados',
    caption: 'Buffet diário preparado com ingredientes selecionados e tempero caseiro.'
  },
  {
    id: 'g3',
    title: 'Pizza com Catupiry e Molhos Especiais',
    category: 'pizzas',
    src: pizzaCatupiryImg,
    alt: 'Pizza quentinha no rodízio de pizzas Donna Luíza',
    caption: 'Massa fina artesanal e queijo borbulhante servidos no ritmo do rodízio.'
  },
  {
    id: 'g4',
    title: 'Seleção Premium Portuguesa & Bacon',
    category: 'pizzas',
    src: pizzaPortuguesaImg,
    alt: 'Pizza artesanal com ingredientes frescos no rodízio',
    caption: 'Mais de 35 sabores elaborados com queijos nobres e frios selecionados.'
  },
  {
    id: 'g5',
    title: 'Pizza Gourmet de Pesto e Manjericão',
    category: 'pizzas',
    src: pizzaPestoImg,
    alt: 'Pizza gourmet pesto de manjericão e molho de tomate fresco',
    caption: 'Sabores tradicionais e combinações gourmet exclusivas no rodízio.'
  },
  {
    id: 'g6',
    title: 'Pizza Especial de Salada Crocante',
    category: 'pizzas',
    src: pizzaSaladaImg,
    alt: 'Pizza de salada especial com azeitonas e ervas nobres',
    caption: 'Acompanhamento de saladas e batata frita à vontade durante todo o rodízio.'
  },
  {
    id: 'g7',
    title: 'Pizza Doce de Morango com Chocolate',
    category: 'sobremesas',
    src: sobremesaImg,
    alt: 'Sobremesa pizza doce morango com chocolate e sorvete',
    caption: 'Irresistíveis pizzas doces e sorvete à vontade inclusos para fechar sua refeição.'
  }
];

export const HIGHLIGHTS = [
  { icon: '🍕', title: 'Mais de 35 Sabores', desc: 'Variedade incrível entre pizzas salgadas e doces servidas quentinhas na mesa.' },
  { icon: '🍦', title: 'Sorvete Incluso', desc: 'Sorvete à vontade sem custo adicional para completar a experiência do rodízio.' },
  { icon: '🥗', title: 'Saladas à Vontade', desc: 'Opções de saladas variadas e frescas inclusas tanto no rodízio quanto no buffet.' },
  { icon: '🍟', title: 'Batata Frita à Vontade', desc: 'Batatinha frita crocante servida quentinha para acompanhar sua pizza.' },
  { icon: '🍽️', title: 'Buffet Variado', desc: 'Almoço por quilo ou buffet livre com pratos quentes e saladas variadas.' },
  { icon: '👨‍👩‍👧', title: 'Ambiente Familiar', desc: 'Espaço aconchegante, seguro e climatizado ideal para todas as idades.' },
  { icon: '📍', title: 'Lindóia Shopping', desc: 'Fácil acesso, estacionamento no shopping e toda a conveniência do 2º piso.' },
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Mariana S. Silva',
    rating: 5,
    date: 'Há 2 semanas',
    visitType: 'Rodízio de Pizzas',
    comment: 'Lugar maravilhoso! O rodízio de pizzas é sensacional, massa leve e recheio na medida certa. O sorvete no final é um toque especial. Atendimento 10!'
  },
  {
    id: 'r2',
    author: 'Carlos Eduardo Ramos',
    rating: 5,
    date: 'Há 1 mês',
    visitType: 'Buffet de Almoço',
    comment: 'Frequento o almoço quase toda semana por causa do trabalho no shopping. Comida muito saborosa, saladas super frescas e opção por quilo excelente.'
  },
  {
    id: 'r3',
    author: 'Fernanda Oliveira',
    rating: 5,
    date: 'Há 3 semanas',
    visitType: 'Rodízio em Família',
    comment: 'Fomos em 6 pessoas comemorar aniversário. A atenção dos garçons é impressionante, as pizzas chegam super rápidas e quentinhas. Recomendamos demais!'
  },
  {
    id: 'r4',
    author: 'Roberto Alencastro',
    rating: 5,
    date: 'Há 1 mês',
    visitType: 'Rodízio de Pizzas',
    comment: 'Preço justo pela qualidade! Mais de 35 sabores e não param de passar na mesa. A pizza doce de morango com chocolate e o sorvete são imbatíveis.'
  },
  {
    id: 'r5',
    author: 'Patricia e Gustavo',
    rating: 5,
    date: 'Há 2 meses',
    visitType: 'Almoço de Domingo',
    comment: 'Melhor buffet do Lindóia Shopping! Estacionamento fácil, ambiente super limpo e acolhedor. Com certeza voltaremos sempre.'
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // Pizzas Salgadas Tradicionais
  { id: 'p1', name: 'Calabresa Especial', category: 'salgada', description: 'Molho de tomate artesanal, mozzarella, fatias de calabresa defumada, cebola e orégano.', isPopular: true },
  { id: 'p2', name: '4 Queijos Donna Luíza', category: 'salgada', description: 'Mozzarella, provolone, catupiry cremoso e parmesão gratinado.', isPopular: true },
  { id: 'p3', name: 'Frango com Catupiry', category: 'salgada', description: 'Peito de frango desfiado temperado com ervas finas e catupiry original.', isPopular: true },
  { id: 'p4', name: 'Portuguesa Tradicional', category: 'salgada', description: 'Presunto cozido, ovos, cebola, ervilhas frescas, azeitonas verdes e mozzarella.' },
  { id: 'p5', name: 'Marguerita Gourmet', category: 'salgada', description: 'Mozzarella de fúfala, fatias de tomate fresco, manjericão e fios de azeite extra virgem.' },
  { id: 'p6', name: 'Bacon Crocante', category: 'salgada', description: 'Massa leve, queijo derretido e cubos de bacon dourados crocantes.' },
  { id: 'p7', name: 'Pesto com Queijo', category: 'salgada', description: 'Pesto especial de manjericão fresco, parmesão e base de mozzarella nobre.', isPopular: true },
  { id: 'p8', name: 'Cheddar & Alho Poró', category: 'salgada', description: 'Cheddar cremoso especial, alho poró salteado no azeite e gratinado.' },
  { id: 'p9', name: 'Palmito com Requeijão', category: 'salgada', description: 'Palmitos nobres em rodelas, requeijão cremoso e toque de orégano.' },
  { id: 'p10', name: 'Lombo Canadense', category: 'salgada', description: 'Lombo defumado fatiado, cebola roxa e queijo derretido.' },
  
  // Pizzas Especiais / Rodízio
  { id: 'p11', name: 'Strogonoff de Carne', category: 'especial', description: 'Tiras de filé ao molho de strogonoff caseiro e batata palha por cima.', isPopular: true },
  { id: 'p12', name: 'Atum com Cebola Roxo', category: 'especial', description: 'Atum de primeira qualidade, cebola fatiada, azeitonas e oregano.' },
  { id: 'p13', name: 'Salada Crocante de Azeitonas', category: 'especial', description: 'Mix de salada crocante sobre massa de pizza assada com ervas aromáticas.' },
  { id: 'p14', name: 'Coração de Frango', category: 'especial', description: 'Corações de frango grelhados e temperados na cerveja com queijo derretido.' },

  // Pizzas Doces
  { id: 'd1', name: 'Morango com Chocolate / Nutella', category: 'doce', description: 'Massa doce crocante, calda de chocolate nobre e morangos frescos fatiados.', isPopular: true },
  { id: 'd2', name: 'Doce de Leite com Banana', category: 'doce', description: 'Doce de leite cremoso, rodelas de banana e canela em pó polvilhada.', isPopular: true },
  { id: 'd3', name: 'Prestígio da Casa', category: 'doce', description: 'Chocolate meio amargo, coco ralado úmido e cobertura aveludada.' },
  { id: 'd4', name: 'Romeu e Julieta', category: 'doce', description: 'Goiabada cremosa especial com queijo mozzarella derretido quentinho.' },
  { id: 'd5', name: 'Confeti & Chocolate ao Leite', category: 'doce', description: 'Favorita das crianças: chocolate cremoso com confeitos coloridos.' },

  // Buffet Items
  { id: 'b1', name: 'Buffet de Saladas Variadas', category: 'buffet', description: 'Cenoura ralada, beterraba, folhas nobres, salada de maionese, macarrão frio e grãos.' },
  { id: 'b2', name: 'Pratos Quentes Diários', category: 'buffet', description: 'Arroz, feijão, massas artesanais, gratinados e acompanhamentos da culinária gaúcha.' },
  { id: 'b3', name: 'Acompanhamentos Especiais', category: 'buffet', description: 'Batata frita crocante, farofa artesanal, polenta frita e molhos especiais.' }
];
