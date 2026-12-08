<script setup lang="ts">
import { sections, type Section } from '../sections'

defineProps<{
  activeSection: Section['id']
  activeContent: Section
}>()

const emit = defineEmits<{
  select: [section: Section]
}>()
</script>

<template>
  <section id="inicio" class="home-content" aria-labelledby="hero-title">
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
        @click="emit('select', sections[5])"
      >
        <span>Vamos conversar</span>
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M4 10h12m-5-5 5 5-5 5" />
        </svg>
      </button>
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
</template>
