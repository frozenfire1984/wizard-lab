import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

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

  return { lastConfirmedIndex, onConfirm, onEnter, onReset }
})

