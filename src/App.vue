<template>
  <ClothingSelector />
</template>

<script setup lang="ts">
import ClothingSelector from './components/ClothingSelector.vue';
</script>

<style>
:root {
  --color-primary: #218088;
  --color-surface: #fafafa;
  --color-border: #e5e7eb;
  --color-text: #1f2937;
  --color-text-secondary: #6b7280;
  --space-8: 8px;
  --space-12: 12px;
  --space-16: 16px;
  --space-24: 24px;
  --radius-base: 8px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: var(--space-24);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background-color: #ffffff;
  color: var(--color-text);
}

#app {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
