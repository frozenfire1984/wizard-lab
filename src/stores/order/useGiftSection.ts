import { computed, type Ref, type ComputedRef, watch } from 'vue'
import { GIFTS } from '@/wizard/menu.data.ts'
import type { OrderDraft } from '@/types/order.types.ts'
import type { GiftId } from '@/types/gift.types.ts'
import { MIN_PRICE_FOR_EXTRA_GIFT } from '@/wizard/constants.data.ts'

export function useGiftSection(draft: Ref<OrderDraft>, priceWithoutDiscount: ComputedRef<number>) {
  const selected = computed(() => {
    return GIFTS.find((s) => s.id === draft.value.giftId)
  })

  const isAbility = computed(() => {
    return priceWithoutDiscount.value >= MIN_PRICE_FOR_EXTRA_GIFT
  })

  const giftsShow = computed(() => {
    return GIFTS.filter(function(el) {
      if (!el.is_extra || (el.is_extra && isAbility.value)) {
        return el
      }
    })
  })

  const isExtraSelected = computed(() => {
    return selected.value?.is_extra
  })

  function select(id: GiftId) {
    draft.value.giftId = id
  }

  function reset() {
    draft.value.giftId = null
  }

  const isChoice = computed(() => draft.value.giftId !== null)

  watch(isAbility, (value) => {
    if (!value && isExtraSelected.value) {
      console.log("RESET")
      reset()
    }
  })

  return { selected, isAbility, giftsShow, isExtraSelected, select, reset, isChoice }
}