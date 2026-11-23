import type { ComputedRef } from 'vue'
import type { OrderFinal, Price } from '@/types/order.types.ts'
import type { Timestamp, UUIDString } from '@/api/order.api.types.ts'
import type { Size, Topping } from '@/types/pizza.types.ts'
import type { DeliveryMethod } from '@/types/delivery.types.ts'
import { DISCOUNT } from '@/wizard/constants.data.ts'

interface ArchiveBase {
  size: Size
  topping: Topping[]
  discount: number
  firstName: string
  lastName: string
  phone: string
  orderId: UUIDString
  date: Timestamp
  priceFromServer: Price
}

export type ArchiveOrder =
  | (ArchiveBase & { deliveryMethod: 'pickup' })
  | (ArchiveBase & {
    deliveryMethod: 'courier'
    city: string
    address: string
})



