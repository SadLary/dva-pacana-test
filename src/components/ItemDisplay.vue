<template>
  <div class="section-box">
    <h3 class="section-title">{{ title }}</h3>
    <div v-if="item" class="selected-item">
      {{ item.name }}
    </div>
    <div v-else class="empty-state">
      No item selected
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ClothingItem } from '@/types';

interface Props {
  item: ClothingItem | null;
  title?: string;
}

withDefaults(defineProps<Props>(), {
  title: 'Selected'
});
</script>

<style scoped>
.section-box {
  border: 2px solid var(--color-border);
  border-radius: var(--radius-base);
  padding: var(--space-16);
  min-height: 200px;
}

.section-title {
  font-weight: 600;
  font-size: 14px;
  color: var(--color-text-secondary);
  text-transform: uppercase;
  margin: 0 0 var(--space-16) 0;
  letter-spacing: 0.05em;
}

.selected-item {
  display: inline-flex;
  align-items: center;
  gap: var(--space-8);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-base);
  padding: var(--space-8) var(--space-16);
  font-size: 14px;
}

.empty-state {
  color: var(--color-text-secondary);
  font-size: 14px;
  text-align: center;
  padding: var(--space-24);
}
</style>
