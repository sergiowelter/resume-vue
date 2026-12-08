export const sections = [
  {
    id: 'inicio',
    label: 'Início',
    icon: 'M3 10.5 12 3l9 7.5M5.5 9v11h13V9M9 20v-6h6v6',
    title: 'Ideias que viram experiências digitais.',
    description:
      'Desenvolvedor front-end com foco em interfaces intuitivas, acessíveis e feitas para pessoas.',
  },
  {
    id: 'sobre',
    label: 'Sobre',
    icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0',
    title: 'Curiosidade em cada detalhe.',
    description:
      'Gosto de entender o problema antes de escrever código — e de transformar boas perguntas em soluções simples.',
  },
  {
    id: 'experiencia',
    label: 'Experiência',
    icon: 'M3 7h18v13H3zM8 7V4h8v3M3 12h18M10 12v2h4v-2',
    title: 'Construindo com propósito.',
    description:
      'Experiência criando produtos web, colaborando com times multidisciplinares e levando projetos da ideia à entrega.',
  },
  {
    id: 'projetos',
    label: 'Projetos',
    icon: 'M4 5h16v14H4zM8 9h8M8 13h5M8 16h3',
    title: 'Um pouco do que já fiz.',
    description:
      'Projetos que combinam atenção visual, código sustentável e uma experiência consistente em qualquer tela.',
  },
  {
    id: 'habilidades',
    label: 'Habilidades',
    icon: 'm8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14',
    title: 'Ferramentas para tirar ideias do papel.',
    description:
      'Vue, TypeScript, JavaScript, CSS e as práticas que ajudam a criar aplicações rápidas, acessíveis e confiáveis.',
  },
  {
    id: 'contato',
    label: 'Contato',
    icon: 'M3 5h18v14H3zM3 6l9 7 9-7',
    title: 'Vamos conversar?',
    description:
      'Tem um projeto interessante ou quer trocar uma ideia? Estou sempre aberto a novas conexões.',
  },
] as const

export type Section = (typeof sections)[number]

export const menuSections = [sections[5], sections[1], sections[2], sections[3], sections[4], sections[0]] as const
