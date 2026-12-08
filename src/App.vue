<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import CircularMenu from './components/CircularMenu.vue'
import { sections, type Section } from './sections'
import InicioView from './views/InicioView.vue'
import SobreView from './views/SobreView.vue'

function normalizePath(path: string) {
  return path.replace(/\/+$/, '') || '/'
}

const currentPath = ref(normalizePath(window.location.pathname))
const isAboutPage = computed(() => currentPath.value === '/sobre')
const activeSection = ref<Section['id']>(isAboutPage.value ? 'sobre' : 'inicio')
const activeContent = ref<Section>(sections[0])

function selectSection(section: Section) {
  activeSection.value = section.id
  activeContent.value = section
}

function navigateTo(path: string) {
  const nextPath = normalizePath(path)
  if (nextPath === currentPath.value) return

  window.history.pushState({}, '', nextPath)
  currentPath.value = nextPath
  activeSection.value = nextPath === '/sobre' ? 'sobre' : 'inicio'
  activeContent.value = sections[0]
}

function handleNavigation(event: MouseEvent, path: string) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

  event.preventDefault()
  navigateTo(path)
}

function syncRoute() {
  currentPath.value = normalizePath(window.location.pathname)
  activeSection.value = isAboutPage.value ? 'sobre' : 'inicio'
  activeContent.value = sections[0]
}

onMounted(() => window.addEventListener('popstate', syncRoute))
onUnmounted(() => window.removeEventListener('popstate', syncRoute))
</script>

<template>
  <main class="page-shell">
    <header class="topbar">
      <a
        class="wordmark"
        href="/"
        aria-label="Voltar ao início"
        @click="handleNavigation($event, '/')"
      >
        <span class="wordmark-mark">S</span>
        <span>portfolio<span class="wordmark-period">.</span></span>
      </a>
      <a
        v-if="isAboutPage"
        class="topbar-link"
        href="/"
        aria-label="Voltar para Início"
        @click="handleNavigation($event, '/')"
      >
        <span aria-hidden="true">←</span> Início
      </a>
      <a
        v-else
        class="topbar-link"
        href="/sobre"
        @click="handleNavigation($event, '/sobre')"
      >
        Sobre <span aria-hidden="true">↗</span>
      </a>
      <div class="availability">
        <span class="availability-dot"></span>
        Disponível para oportunidades
      </div>
    </header>

    <section class="page-layout" :class="{ 'about-layout': isAboutPage }">
      <Transition name="page" mode="out-in">
        <InicioView
          v-if="!isAboutPage"
          key="inicio"
          :active-section="activeSection"
          :active-content="activeContent"
          @select="selectSection"
        />
        <SobreView v-else key="sobre" />
      </Transition>
      <CircularMenu
        :active-section="activeSection"
        :is-home-page="!isAboutPage"
        @select="selectSection"
        @navigate="navigateTo"
      />
    </section>

    <footer class="page-footer">
      <span>DESENHADO COM INTENÇÃO <span class="footer-star">✳</span> DESENVOLVIDO COM CUIDADO</span>
      <span class="footer-location">BRASIL <span>—</span> 2026</span>
    </footer>
  </main>
</template>
