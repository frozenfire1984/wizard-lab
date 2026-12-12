<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useOrderStore } from '@/stores/order.store.ts'
import { useStepStore } from '@/stores/steps.store.ts'
import { nextStep, prevStep, stepIndex } from '@/utils/steps.utils.ts'

const order = useOrderStore()
const step = useStepStore()

const router = useRouter()
const route = useRoute()

function onNextClick() {
  step.onConfirm(stepIndex(route.name))
  router.push(nextStep(route.name))
}

function onPrevClick() {
  router.push(prevStep(route.name))
}
</script>

<template>
  <div class="wizard-step">
    <button class="btn btn_wire" @click="onPrevClick">Back</button>
    <h2 class="wizard-step__title">Step {{ step.currentName }}</h2>
    <div class="wizard-step__body">
      <ul :class="$style.items">
        <li
          v-for="gift in order.gift.giftsShow"
          :class="[$style.item, { [$style.selected]: gift.id === order.draft.giftId, [$style.item_mark]: gift.is_extra }]"
          :key="gift.id"
        >
          <div>
            <strong :class="$style.title">{{ gift.title }}</strong>
          </div>
          <button class="btn" @click="order.gift.select(gift.id)">Choice</button>
        </li>
      </ul>
    </div>
    <footer class="wizard-step__footer">
      <button v-if="order.gift.isChoice" class="btn btn_wire" @click="order.gift.reset">Reset</button>

      <button class="btn" @click="onNextClick">
        {{ order.gift.isChoice ? 'Next' : 'Skip' }}
      </button>
    </footer>
  </div>
</template>

<style module>
.items {
  display: grid;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.item {
  display: grid;
  gap: 6px;
  padding: 12px;
  border: 1px lightgrey solid;
  border-radius: 8px;
}

.item_mark {
  position: relative;

  &::before {
    content: "*";
    position: absolute;
    inset: 0 0 auto auto;
    font-size: 20px;
    color: red;
  }
}

.title {
  font-size: 1.1rem;
}

.selected {
  border-color: darkgreen;
  box-shadow: 0 0 0 5px rgba(0, 255, 0, .2);
}
</style>
