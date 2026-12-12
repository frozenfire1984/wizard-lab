<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { TOPPINGS } from '@/wizard/menu.data.ts'
import { useOrderStore } from '@/stores/order.store.ts'
import { useStepStore } from '@/stores/steps.store.ts'
import { stepIndex, nextStep, prevStep } from '@/utils/steps.utils.ts'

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

      <div>Selected size: <strong>{{ order.size.selected?.title }}</strong></div>

      <hr>

      <ul :class="$style.items">
        <li
          v-for="item in TOPPINGS"
          :class="[$style.item, { [$style.selected]: order.topping.isSelected(item.id)}]"
          :key="item.id">
          <strong>{{ item.title }}</strong>
          <div :class="$style.price">
            <strong>Price:</strong> {{ item.price }}$
          </div>
          <button class="btn" @click="order.topping.toggle(item.id)">Add</button>
        </li>
      </ul>
    </div>
    <footer class="wizard-step__footer">
      <button class="btn" @click="onNextClick" :disabled="!order.topping.noEmpty">Next</button>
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
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 12px;
  border: 1px lightgrey solid;
  border-radius: 8px;
}

.price {
  margin-left: auto;
}

.selected {
  border-color: darkgreen;
  box-shadow: 0 0 0 5px rgba(0, 255, 0, .2);
}
</style>