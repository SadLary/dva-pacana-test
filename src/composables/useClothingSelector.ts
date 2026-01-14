import { ref, type Ref } from 'vue';
import type { ClothingItem } from '@/types';
import { USER_ITEMS, CHOICE_ITEMS } from '@/data/clothingItems';

export function useClothingSelector() {
  const userItems: Ref<ClothingItem[]> = ref([...USER_ITEMS]);
  const choiceItems: Ref<ClothingItem[]> = ref([...CHOICE_ITEMS]);
  const selectedUserItems: Ref<ClothingItem[]> = ref([]);
  const selectedChoiceItem: Ref<ClothingItem | null> = ref(null);

  const selectUserItem = (item: ClothingItem): void => {
    if (selectedUserItems.value.length < 6 && !isUserItemSelected(item.id)) {
      selectedUserItems.value.push(item);
    }
  };

  const deselectUserItem = (item: ClothingItem): void => {
    selectedUserItems.value = selectedUserItems.value.filter(
      (i) => i.id !== item.id
    );
  };

  const removeUserItem = (id: number): void => {
    selectedUserItems.value = selectedUserItems.value.filter(
      (i) => i.id !== id
    );
  };

  const selectChoiceItem = (item: ClothingItem): void => {
    selectedChoiceItem.value = item;
  };

  const deselectChoiceItem = (): void => {
    selectedChoiceItem.value = null;
  };

  const isUserItemSelected = (id: number): boolean => {
    return selectedUserItems.value.some((item) => item.id === id);
  };

  const isChoiceItemSelected = (id: number): boolean => {
    return selectedChoiceItem.value?.id === id;
  };

  const isUserItemDisabled = (id: number): boolean => {
    return (
      !isUserItemSelected(id) &&
      selectedUserItems.value.length >= 6
    );
  };

  return {
    userItems,
    choiceItems,
    selectedUserItems,
    selectedChoiceItem,
    selectUserItem,
    deselectUserItem,
    removeUserItem,
    selectChoiceItem,
    deselectChoiceItem,
    isUserItemSelected,
    isChoiceItemSelected,
    isUserItemDisabled
  };
}

