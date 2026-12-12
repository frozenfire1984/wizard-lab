import { computed, type Ref } from 'vue'
import { GIFTS } from '@/wizard/menu.data.ts'
import type { OrderDraft } from '@/types/order.types.ts'
import type { GiftId } from '@/types/gift.types.ts'

export function useGiftSection(draft: Ref<OrderDraft>) {

  const selected = computed(() => {
    return GIFTS.find((s) => s.id === draft.value.giftId)
  })

  function select(id: GiftId) {
    draft.value.giftId = id
  }

  function reset() {
    draft.value.giftId = null
  }

  const isChoice = computed(() => draft.value.giftId !== null)

  return { selected, select, reset, isChoice }
}