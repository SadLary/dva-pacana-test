<template>
  <div class="container">
    <div class="top-section">
      <SelectedItemsList
        :items="selectedUserItems"
        @remove="removeUserItem"
        title="Your Selection"
      ></SelectedItemsList>
      <ItemDisplay
        :item="selectedChoiceItem"
        title="Choice Selection"
      ></ItemDisplay>
    </div>

    <div class="bottom-section">
      <ItemsSelector
        :items="userItems"
        :selected-items="selectedUserItems"
        :max-selectable="6"
        @select="selectUserItem"
        @deselect="deselectUserItem"
        title="Your Items"
      ></ItemsSelector>
      <ItemsSelector
        :items="choiceItems"
        :selected-items="selectedChoiceItem ? [selectedChoiceItem] : []"
        :max-selectable="1"
        @select="selectChoiceItem"
        @deselect="deselectChoiceItem"
        title="Available Choices"
      ></ItemsSelector>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useClothingSelector } from '@/composables/useClothingSelector';
import ItemDisplay from './ItemDisplay.vue';
import ItemsSelector from './ItemsSelector.vue';
import SelectedItemsList from './SelectedItemsList.vue';

const {
  userItems,
  choiceItems,
  selectedUserItems,
  selectedChoiceItem,
  selectUserItem,
  deselectUserItem,
  removeUserItem,
  selectChoiceItem,
  deselectChoiceItem
} = useClothingSelector();
</script>

<style scoped>
.container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-24);
  min-height: 100vh;
}

.top-section {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-24);
  margin-bottom: var(--space-24);
}

.bottom-section {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-24);
}

@media (max-width: 768px) {
  .container,
  .top-section,
  .bottom-section {
    grid-template-columns: 1fr;
  }
}
</style>
