<script setup lang="ts">
import { ref, type CSSProperties } from 'vue'
import SobreView from './views/SobreView.vue'

const sections = [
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

const isMenuOpen = ref(true)
const activeSection = ref<(typeof sections)[number]['id']>('inicio')
const activeContent = ref<(typeof sections)[number]>(sections[0])
const isAboutPage = window.location.pathname.replace(/\/+$/, '') === '/sobre'

function itemPosition(index: number): CSSProperties {
  const angle = (index / sections.length) * Math.PI * 2 - Math.PI / 2
  const radius = 158

  return {
    '--offset-x': `${Math.cos(angle) * radius}px`,
    '--offset-y': `${Math.sin(angle) * radius}px`,
    '--item-delay': `${index * 65}ms`,
  } as CSSProperties
}

function selectSection(section: (typeof sections)[number]) {
  activeSection.value = section.id
  activeContent.value = section
}
</script>

<template>
  <SobreView v-if="isAboutPage" />
  <main v-else class="page-shell">
    <header class="topbar">
      <a class="wordmark" href="/" aria-label="Voltar ao início">
        <span class="wordmark-mark">S</span>
        <span>portfolio<span class="wordmark-period">.</span></span>
      </a>
      <a class="topbar-link" href="/sobre">Sobre <span aria-hidden="true">↗</span></a>
      <div class="availability">
        <span class="availability-dot"></span>
        Disponível para oportunidades
      </div>
    </header>

    <section id="inicio" class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow"><span>01</span> PORTFÓLIO • DESENVOLVIMENTO FULL STACK</p>
        <h1 id="hero-title">
          Sergio Welter<br />
          <span class="name-highlight">Desenvolvedor Full Stack</span>
        </h1>
        <p class="hero-description">
          Crio experiências digitais que aproximam boas ideias das pessoas.
          Explore os pontos ao redor para conhecer um pouco mais do meu trabalho.
        </p>
        <button
          class="contact-link"
          type="button"
          @click="selectSection(sections[5])"
        >
          <span>Vamos conversar</span>
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 10h12m-5-5 5 5-5 5" />
          </svg>
        </button>
      </div>

      <div class="navigation-stage">
        <nav class="circular-menu" :class="{ 'is-open': isMenuOpen }" aria-label="Navegação do portfólio">
          <div class="orbit orbit-outer" aria-hidden="true"></div>
          <div class="orbit orbit-inner" aria-hidden="true"></div>
          <div class="orbit-glow" aria-hidden="true"></div>

          <template v-for="(section, index) in sections" :key="section.id">
            <a
              v-if="section.id === 'sobre'"
              class="orbit-item"
              :style="itemPosition(index)"
              href="/sobre"
              :aria-label="section.label"
              :tabindex="isMenuOpen ? 0 : -1"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path :d="section.icon" />
              </svg>
              <span class="orbit-tooltip">{{ section.label }}</span>
            </a>
            <button
              v-else
              class="orbit-item"
              :class="{ 'is-active': activeSection === section.id }"
              :style="itemPosition(index)"
              :aria-label="section.label"
              :aria-current="activeSection === section.id ? 'page' : undefined"
              :tabindex="isMenuOpen ? 0 : -1"
              @click="selectSection(section)"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path :d="section.icon" />
              </svg>
              <span class="orbit-tooltip">{{ section.label }}</span>
            </button>
          </template>

          <button
            class="menu-toggle"
            type="button"
            :aria-expanded="isMenuOpen"
            :aria-label="isMenuOpen ? 'Fechar menu circular' : 'Abrir menu circular'"
            @click="isMenuOpen = !isMenuOpen"
          >
            <span class="toggle-icon" :class="{ 'is-cross': isMenuOpen }">
              <span></span>
              <span></span>
            </span>
            <span class="toggle-label">{{ isMenuOpen ? 'FECHAR' : 'MENU' }}</span>
          </button>

          <span class="orbit-center-label" aria-hidden="true">SW</span>
        </nav>

        <div class="stage-hint">
          <span class="hint-key">↗</span>
          <span>SELECIONE UM PONTO</span>
        </div>
      </div>

      <div class="section-preview" aria-live="polite">
        <span class="preview-index">{{ String(sections.findIndex((section) => section.id === activeSection) + 1).padStart(2, '0') }}</span>
        <div class="preview-copy">
          <p class="preview-label">{{ activeContent.label }}</p>
          <h2>{{ activeContent.title }}</h2>
          <p class="preview-description">{{ activeContent.description }}</p>
        </div>
        <span class="preview-arrow" aria-hidden="true">↗</span>
      </div>
    </section>

    <footer class="page-footer">
      <span>DESENHADO COM INTENÇÃO <span class="footer-star">✳</span> DESENVOLVIDO COM CUIDADO</span>
      <span class="footer-location">BRASIL <span>—</span> 2026</span>
    </footer>
  </main>
</template>
