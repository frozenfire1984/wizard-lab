import { type RouteLocationRaw } from 'vue-router'
import { WIZARD_STEPS } from '@/wizard/steps.data.ts'
import type { RouteRecordName } from 'vue-router'

export function stepIndex(name: RouteRecordName):number {
  return WIZARD_STEPS.findIndex(s => s.name === name)
}

export function nextStep(name: RouteRecordName): RouteLocationRaw {
  const index = stepIndex(name)
  if (index === -1) throw new Error(`nextStep: "${String(name)}" — is not step of wizard`)

  const next = WIZARD_STEPS[index + 1]
  if (!next) throw new Error(`nextStep: after "${String(name)}" steps are not exist`)

  return { name: next.name } as RouteLocationRaw
}

export function prevStep(name: RouteRecordName): RouteLocationRaw {
  const index = stepIndex(name)
  if (index === -1) throw new Error(`prevStep: "${String(name)}" — is not step of wizard`)

  const prev = WIZARD_STEPS[index - 1]
  if (!prev) throw new Error(`prevStep: before "${String(name)}" steps are not exist`)

  return { name: prev.name } as RouteLocationRaw
}