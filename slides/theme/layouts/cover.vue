<script setup lang="ts">
import { computed } from 'vue'
import { deckStyle } from '../composables/deckStyle'

const props = defineProps<{ eyebrow?: string; author?: string; image?: string; alt?: string; date?: string }>()
// Le frontmatter n'est pas réécrit par Vite : on préfixe la base (GitHub Pages sert sous /<repo>/)
const asset = (path: string) => path.startsWith('/') ? import.meta.env.BASE_URL + path.slice(1) : path
const imageSrc = computed(() => props.image && asset(props.image))
</script>
<template>
  <!-- Style Jen : charte de la Journée de l'écoconception numérique -->
  <div v-if="deckStyle === 'jen'" class="slidev-layout jen-cover">
    <header class="jen-cover__header">
      <img class="jen-cover__logo" :src="asset('/jen/logo.svg')" alt="Journée de l'écoconception numérique" width="171" height="67" />
      <span v-if="date" class="jen-cover__edition">{{ date }}</span>
    </header>
    <div class="jen-cover__hero">
      <div class="jen-cover__art">
        <img v-if="image" class="jen-cover__avatar" :src="imageSrc" :alt="alt ?? ''" />
      </div>
      <div class="jen-cover__content">
        <p v-if="eyebrow" class="date">{{ eyebrow }}</p>
        <slot />
      </div>
    </div>
  </div>
  <!-- Style Yoan : thème Signal -->
  <div v-else class="slidev-layout gc-dark gc-cover">
    <img v-if="image" class="media" :src="imageSrc" :alt="alt ?? ''" />
    <div>
      <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
      <slot />
      <div v-if="author" class="author">{{ author }}</div>
    </div>
  </div>
</template>
