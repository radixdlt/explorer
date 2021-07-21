<template>
  <div class="tooltip-box">
    <slot />
    <div
      class="tooltip"
    >
      <span
        class="text"
      >{{ $t(textKey) }}</span>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

const Tooltip = defineComponent({
  name: 'Tooltip',
  props: {
    textKey: {
      type: String,
      required: true
    }
  }
})

export default Tooltip
</script>

<style scoped>
.tooltip-box {
  position: relative;
  display: inline-block;
}

.tooltip-box:hover .tooltip{
  opacity: 1;
}

.tooltip {
  color: #4F758B;
  border: #4F758B 1px solid;
  text-align: center;
  padding: 5px 0;
  border-radius: 4px;

  width: 240px;
  bottom: 150%;
  left: 50%;
  margin-left: -120px;

  opacity: 0;
  transition: opacity 1s;

  position: absolute;
  z-index: 1;

  background: #F7F7FD;
}

</style>
