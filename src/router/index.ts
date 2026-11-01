import { createRouter, createWebHistory, type RouteLocationAsPath, type RouteLocationRaw } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import WizardView from '@/views/wizard/WizardView.vue'
import type { RouteRecordRaw } from 'vue-router'
import StepSize from '@/views/wizard/StepSize.vue'
import StepToppings from '@/views/wizard/StepToppings.vue'
import StepDelivery from '@/views/wizard/StepDelivery.vue'
import StepConfirm from '@/views/wizard/StepConfirm.vue'
import ArchiveView from '@/views/ArchiveView.vue'
import { useOrderStore } from '@/stores/order.store.ts'
import { WIZARD_STEPS } from '@/wizard/steps.data.ts'
import { useStepStore } from '@/stores/steps.store.ts'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/wizard',
      name: 'wizard',
      component: WizardView,
      redirect: { name: WIZARD_STEPS[0].name },
      children: WIZARD_STEPS.map((step):RouteRecordRaw => ({
        path: step.path,
        name: step.name,
        component: step.component,
        meta: {
          title: step.title,
        },
        beforeEnter: (to ,from) => {
          const stepStore = useStepStore()
          const index = WIZARD_STEPS.findIndex(s => s.name === to.name)

          if (index > stepStore.lastConfirmedIndex + 1) {
            const target = WIZARD_STEPS[stepStore.lastConfirmedIndex + 1]
            if (target) return { name: target.name } as RouteLocationRaw
          }
        }
      })),
    },
    {
      path: '/archive',
      name: 'archive',
      component: ArchiveView,
    },
  ],
})

router.afterEach((to) => {
  const step = useStepStore()
  const index = WIZARD_STEPS.findIndex((s) => s.name === to.name)
  if (index !== -1) step.onEnter(index)
})

export default router
