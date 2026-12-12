<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useOrderStore } from '@/stores/order.store.ts'
import { useStepStore } from '@/stores/steps.store.ts'
import { prevStep } from '@/utils/steps.utils.ts'

const order = useOrderStore()
const step = useStepStore()

const router = useRouter()
const route = useRoute()

function goToNewOrder () {
  order.newOrder()
  step.onReset()
  router.push({ name: 'wizard' })
}

function onPrevClick() {
  router.push(prevStep(route.name))
}
</script>

<template>
  <div class="wizard-step">
    <button class="btn btn_wire" @click="onPrevClick" :disabled="order.checkoutStatus !== 'idle'">Back</button>
    <h2 class="wizard-step__title">Step {{ step.currentName }}</h2>
    <div class="wizard-step__body">
      <div class="btn-wrapper">
        <button
          :disabled="order.checkoutStatus !== 'idle'"
          class="btn"
          @click="order.checkout()">
          Confirm Order!
        </button>

        <button
          v-if="order.canStartNewOrder"
          class="btn"
          @click="goToNewOrder()">
          New Order!
        </button>
      </div>

      <hr v-if="order.checkoutStatus !== 'idle'" />

      <div v-if="order.checkoutStatus === 'loading'" :class="$style.send">Order sending...</div>
      <div v-if="order.checkoutStatus === 'error'" :class="$style.err">Error order!</div>
      <div v-if="order.checkoutStatus === 'success'" :class="$style.sus">Order complete!</div>
    </div>
  </div>
</template>

<style module>
.send {
  color: gray;
}

.err {
  color: red;
}

.sus {
  color: green;
}
</style>
