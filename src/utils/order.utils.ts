import type { OrderDraft, OrderFinal, Price } from '@/types/order.types.ts'
import type { Size, Topping } from '@/types/pizza.types.ts'
import type { Gift } from '@/types/gift.types.ts'
import type { DeliveryMethod } from '@/types/delivery.types.ts'
import type { ArchiveOrder } from '@/types/archive.types.ts'
import type { SubmitOrderResponse } from '@/api/order.api.types.ts'

export function emptyDraft():OrderDraft {
  return {
    sizeId: null,
    toppingIds: [],
    deliveryMethod: 'pickup',
    firstName: "",
    lastName: "",
    phone: "",
    city: "",
    address: "",
    giftId: null,
  }
}

export function buildOrder(draft: OrderDraft, price: Price):OrderFinal {

  if (draft.sizeId === null) throw new Error('buildOrder: sizeId not exist')
  if (draft.toppingIds.length === 0) throw new Error('buildOrder: toppingIds is empty')

  const { city, address, ...base } = draft

  if (draft.deliveryMethod === 'pickup') {
    return {
      ...base,
      sizeId: draft.sizeId,
      deliveryMethod: 'pickup',
      price,
    }
  }

  return {
    ...base,
    sizeId: draft.sizeId,
    deliveryMethod: 'courier',
    city,
    address,
    price,
  }
}

export function buildArchiveOrder(
  size: Size | undefined,
  topping: Topping[],
  gift: Gift | undefined,
  discount: number,
  draft: OrderDraft,
  resp: SubmitOrderResponse
): ArchiveOrder {

  if (!size) throw new Error('buildArchiveOrder: size not exist')
  if (topping.length === 0) throw new Error('buildArchiveOrder: topping is empty')

  const base = {
    size: { ...size },
    topping: topping.map(item => ({ ...item })),
    gift: gift ? { ...gift } : null,
    discount: discount,
    deliveryMethod: draft.deliveryMethod,
    firstName: draft.firstName,
    lastName: draft.lastName,
    phone: draft.phone,
    orderId: resp.orderId,
    date: resp.date,
    priceFromServer: resp.price,
  }

  if (draft.deliveryMethod === 'courier') {
    return {
      ...base,
      city: draft.city,
      address: draft.address,
      deliveryMethod: 'courier',
    }
  }

  return {
    ...base,
    deliveryMethod: 'pickup',
  }
}