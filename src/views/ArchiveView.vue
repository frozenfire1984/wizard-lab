<script setup lang="ts">
import { useArchiveStore } from '@/stores/archive.store.ts'

const archive = useArchiveStore()

</script>

<template>
  <section>
    <article>
      <h1>Archive</h1>
      <div>
        <ul>
          <li v-for="item in archive.items" :key="item.orderId">
            <pre>
              {{ item }}
            </pre>
          </li>
        </ul>
      </div>
    </article>
  </section>
</template>