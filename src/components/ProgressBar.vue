<script setup lang="ts">
const props = defineProps({
  percent: {
    type: Number,
    required: true,
  },
  label: {
    type: String,
    default: "Progress",
  }
})
</script>

<template>
  <div
    class="progress"
    role="progressbar"
    :aria-label="props.label"
    :aria-valuenow="props.percent"
    :aria-valuemin="0"
    :aria-valuemax="100"
  >
    <div
      class="progress__body" :style="{ width: props.percent + '%'}"></div>
  </div>
</template>

<style lang="scss" scoped>
.progress {
  display: flex;
  margin-bottom: 12px;
  padding: 2px;
  border: 1px #ccc solid;
  height: 20px;
  border-radius: 10px;

  &__body {
    background-color: green;
    border-radius: inherit;

    @media (prefers-reduced-motion: no-preference) {
      transition: width 1s linear;
    }
  }
}
</style>
