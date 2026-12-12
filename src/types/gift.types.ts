export type GiftId = string

export interface Gift {
  id: GiftId,
  title: string,
  is_extra?: boolean
}
