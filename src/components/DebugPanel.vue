<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps({
  data: {
    type: Object,
    required: true,
  }
})

const visible = ref(false)

function onToggleVisible () {
  visible.value = !visible.value
}
</script>

<template>
  <div v-if="visible" class="debugger">
    <pre>
{{ props.data }}
    </pre>
  </div>
  <button class="btn debugger-btn" @click="onToggleVisible">{{ visible ? 'Hide' : 'Show' }} debug</button>
</template>

<style lang="scss" scoped>
.debugger-btn {
  position: fixed;
  inset: 12px 12px auto auto;
}

.debugger {
  position: fixed;
  top: 0;
  right: 0;
  height: 100%;
  width: 300px;
  overflow: scroll;
  padding: 50px 10px 10px;
  border: 1px gray solid;
  background-color: #fff;
  font-size: 10px;
}
</style>
