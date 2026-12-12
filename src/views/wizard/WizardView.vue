<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { useOrderStore } from '@/stores/order.store.ts'
import { computed } from 'vue'
import { WIZARD_STEPS } from '@/wizard/steps.data.ts'
import { useStepStore } from '@/stores/steps.store.ts'
import ProgressBar from '@/components/ProgressBar.vue'
import DebugPanel from '@/components/DebugPanel.vue'

const order = useOrderStore()
const step = useStepStore()

const date = computed(() => {
  if (order.responseState?.date) {
    return new Date(order.responseState.date).toLocaleString();
  } else {
    return null
  }
})

order.$subscribe((mutation, state) => {
  console.log('[order]', mutation.type, JSON.parse(JSON.stringify(state)))
})
</script>

<template>
  <section class="wizard">
    <aside class="wizard__aside">
      <b>{{ step.currentName }}</b>

      <hr>

      <nav class="wizard__step-nav" :class="{ 'wizard__step-nav_blocked': order.checkoutStatus !== 'idle' }">
        <RouterLink
          v-for="step in WIZARD_STEPS"
          :key="step.name"
          :to="{ name: step.name }"
        >{{ step.title }}</RouterLink>

      </nav>

      <div v-if="order.totalPrice || order.responseState?.price">
        <hr />
        Total price: <strong>{{ order.totalPrice || order.responseState?.price }}$</strong>
      </div>

      <div v-if="order.discount">
        Your discount: <strong :class="$style.discount">{{order.discount}}$</strong>
      </div>

      <div v-if="order.gift.isAbility" :class="$style.discount">
        Вам дополнителньый подарок!
      </div>

      <div v-if="order.checkoutStatus === 'success'" :class="$style.susBadge">
        Order <em>{{ order.responseState?.orderId }}</em> created at <br />
        {{ date }}! <hr />
        Price: {{ order.responseState?.price }}$
      </div>
    </aside>

    <main class="wizard__body">
      <ProgressBar :percent="step.progress" label="Progress of order" />
      <RouterView />
    </main>
  </section>

  <DebugPanel :data="order" />

</template>

<style module>
.discount {
  color: red;
}

.susBadge {
  margin-top: 16px;
  padding: 12px;
  background-color: green;
  color: #fff;
  border-radius: 8px;
}

</style>

<style scoped lang="scss">
.wizard {
  display: grid;
  grid-template-columns: 1fr 4fr;
  block-size: 100%;
  align-items: start;

  &__aside {
    align-self: stretch;
    padding-right: 8px;
    border-right: 1px var(--pl-border-color) solid;
  }

  &__step-nav {
    display: flex;
    flex-direction: column;
    gap: 16px;

    &_blocked a {
      pointer-events: none;
      opacity: .5;
      text-decoration: none;
    }

    .router-link-active ~ a {
      pointer-events: none;
      opacity: .5;
      text-decoration: none;
    }
  }

  &__body {
    display: grid;
    padding-left: 24px;
  }
}

:deep(.wizard-step) {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

:deep(.wizard-step__title) {
  margin-bottom: 1em;
}

:deep(.wizard-step__body) {
  flex: 1;
}

:deep(.wizard-step__footer) {
  display: flex;
  justify-content: end;
  gap: 8px;
  margin-top: 12px;
  border-top: 1px #ccc solid;
  padding-block: 12px;
}
</style>
