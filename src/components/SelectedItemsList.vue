<template>
  <div class="section-box">
    <h3 class="section-title">{{ title }}</h3>
    <div v-if="items.length > 0" class="selected-items">
      <div
        v-for="(item, index) in items"
        :key="item.id"
        class="selected-item"
      >
      <!-- Можно отдельно описать getItemIndex с типом Number -->
        <span>{{ (index as number) + 1 }}. {{ item.name }}</span>
        <button
          @click="removeItem(item.id)"
          class="selected-item-remove"
          title="Remove"
        >
          ×
        </button>
      </div>
    </div>
    <div v-else class="empty-state">
      No items selected
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ClothingItem } from '@/types';

interface Props {
  items: ClothingItem[];
  title?: string;
}

withDefaults(defineProps<Props>(), {
  title: 'Selected Items'
});

const emit = defineEmits<{
  remove: [id: number];
}>();

const removeItem = (id: number): void => {
  emit('remove', id);
};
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

.selected-items {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-8);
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

.selected-item-remove {
  cursor: pointer;
  background: none;
  border: none;
  color: var(--color-text-secondary);
  font-size: 16px;
  padding: 0;
  display: flex;
  align-items: center;
}

.selected-item-remove:hover {
  color: var(--color-text);
}

.empty-state {
  color: var(--color-text-secondary);
  font-size: 14px;
  text-align: center;
  padding: var(--space-24);
}
</style>
