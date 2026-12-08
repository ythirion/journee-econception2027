<script setup lang="ts">
import { deckStyle, deckStyles } from './composables/deckStyle'
</script>
<!-- Sélecteur de style dans la barre de navigation : s'applique à toutes les slides -->
<template>
  <label class="slidev-icon-btn deck-style-picker" title="Style du deck">
    <span class="sr-only">Style du deck</span>
    <select v-model="deckStyle">
      <option v-for="style in deckStyles" :key="style.id" :value="style.id">{{ style.label }}</option>
    </select>
  </label>
</template>
<style scoped>
.deck-style-picker select {
  font: inherit;
  font-size: 14px;
  color: inherit;
  background: transparent;
  border: 1px solid currentColor;
  border-radius: 4px;
  padding: 2px 6px;
  cursor: pointer;
}
.deck-style-picker option {
  color: #0A0A0A;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>
