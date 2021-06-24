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
  color: #ffffff;
  text-align: center;
  padding: 5px 0;
  border-radius: 4px;

  width: 120px;
  bottom: 150%;
  left: 50%;
  margin-left: -60px;

  opacity: 0;
  transition: opacity 1s;

  position: absolute;
  z-index: 1;

  background: #7A99AC;
}

.text::after {
  content: " ";
  position: absolute;
  top: 100%;
  left: 50%;
  margin-left: -5px;
  border-width: 5px;
  border-style: solid;
  border-color: #7A99AC transparent transparent transparent;
  /* height:100px; */
}
</style>
