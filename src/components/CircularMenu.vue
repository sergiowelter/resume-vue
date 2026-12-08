<script setup lang="ts">
import { ref, type CSSProperties } from 'vue'
import { menuSections, type Section } from '../sections'

const props = withDefaults(
  defineProps<{
    activeSection: Section['id']
    isHomePage?: boolean
  }>(),
  { isHomePage: true },
)

const emit = defineEmits<{
  select: [section: Section]
  navigate: [path: string]
}>()

const isMenuOpen = ref(true)

function navigate(event: MouseEvent, path: string) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

  event.preventDefault()
  emit('navigate', path)
}

function itemPosition(index: number): CSSProperties {
  const selectedIndex = menuSections.findIndex((section) => section.id === props.activeSection)
  const homeIndex = menuSections.findIndex((section) => section.id === 'inicio')
  const positionIndex = (index - selectedIndex + homeIndex + menuSections.length) % menuSections.length
  const angle = (positionIndex / menuSections.length) * Math.PI * 2 - Math.PI / 2
  const radius = 158

  return {
    '--offset-x': `${Math.cos(angle) * radius}px`,
    '--offset-y': `${Math.sin(angle) * radius}px`,
    '--item-delay': `${index * 65}ms`,
  } as CSSProperties
}
</script>

<template>
  <div class="navigation-stage">
    <nav class="circular-menu" :class="{ 'is-open': isMenuOpen }" aria-label="Navegação do portfólio">
      <div class="orbit orbit-outer" aria-hidden="true"></div>
      <div class="orbit orbit-inner" aria-hidden="true"></div>
      <div class="orbit-glow" aria-hidden="true"></div>

      <template v-for="(section, index) in menuSections" :key="section.id">
        <a
          v-if="section.id === 'sobre'"
          class="orbit-item"
          :class="{ 'is-active': activeSection === section.id }"
          :style="itemPosition(index)"
          href="/sobre"
          :aria-label="section.label"
          :aria-current="activeSection === section.id ? 'page' : undefined"
          :tabindex="isMenuOpen ? 0 : -1"
          @click="navigate($event, '/sobre')"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path :d="section.icon" />
          </svg>
          <span class="orbit-tooltip">{{ section.label }}</span>
        </a>
        <a
          v-else-if="section.id === 'inicio' && !isHomePage"
          class="orbit-item"
          :class="{ 'is-active': activeSection === section.id }"
          :style="itemPosition(index)"
          href="/"
          :aria-label="section.label"
          :aria-current="activeSection === section.id ? 'page' : undefined"
          :tabindex="isMenuOpen ? 0 : -1"
          @click="navigate($event, '/')"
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
          @click="emit('select', section)"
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
</template>
