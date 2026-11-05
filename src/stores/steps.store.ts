import { defineStore } from 'pinia'
import { useRoute } from 'vue-router'
import { ref, computed } from 'vue'
import { WIZARD_STEPS } from '@/wizard/steps.data.ts'
import { stepIndex } from '@/utils/steps.utils.ts'

export const useStepStore = defineStore('steps', () => {

  const lastConfirmedIndex = ref(-1)

  function onConfirm (index: number) {
    if (index > lastConfirmedIndex.value) lastConfirmedIndex.value = index
  }

  function onEnter(index: number) {
      if (index <= lastConfirmedIndex.value) lastConfirmedIndex.value = index - 1
  }

  function onReset () {
    lastConfirmedIndex.value = -1
  }

  const totalSteps = WIZARD_STEPS.length

  const route = useRoute()

  const current = computed(() => {
    const index = stepIndex(route.name)
    return index === -1 ? null : index + 1
  })

  const currentName = computed(() => {
    const item = WIZARD_STEPS[stepIndex(route.name)]
    if (item) return item.title
    return null
  })

  const progress = computed(() => {
    if (current.value !== null) return (current.value / totalSteps) * 100
    return 0
  })

  return { lastConfirmedIndex, onConfirm, onEnter, onReset, current, currentName, totalSteps, progress }
})

