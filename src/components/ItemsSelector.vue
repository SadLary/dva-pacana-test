<template>
  <div class="section-box">
    <h3 class="section-title">{{ title }}</h3>
    <div class="items-grid">
      <button
        v-for="item in items"
        :key="item.id"
        @click="toggleItem(item)"
        :class="['item-button', { selected: isSelected(item.id) }]"
        :disabled="isDisabled(item.id)"
      >
        {{ item.name }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ClothingItem } from '@/types';

interface Props {
  items: ClothingItem[];
  selectedItems: ClothingItem[];
  maxSelectable: number;
  title?: string;
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Select Items'
});

const emit = defineEmits<{
  select: [item: ClothingItem];
  deselect: [item: ClothingItem];
}>();

const isSelected = (id: number): boolean => {
  return props.selectedItems.some((item: { id: number; }) => item.id === id);
};

const isDisabled = (id: number): boolean => {
  if (isSelected(id)) return false;
  return props.selectedItems.length >= props.maxSelectable;
};

const toggleItem = (item: ClothingItem): void => {
  if (isSelected(item.id)) {
    emit('deselect', item);
  } else {
    emit('select', item);
  }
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

.items-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-8);
}

.item-button {
  padding: var(--space-12) var(--space-16);
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-base);
  cursor: pointer;
  font-size: 14px;
  color: var(--color-text);
  transition: all 150ms;
  text-align: left;
}

.item-button:hover {
  border-color: var(--color-primary);
  background-color: var(--color-surface);
}

.item-button.selected {
  background-color: var(--color-primary);
  color: #ffffff;
  border-color: var(--color-primary);
}

.item-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .items-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
