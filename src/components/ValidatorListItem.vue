<template>
  <div class="bg-white divide-y divide-gray-200 flex items-center border-l border-r border-solid border-rGrayLightest">
    <div class="px-4 py-4 whitespace-nowrap text-sm font-medium text-rBlack bg-rOffwhite border-l border-r border-solid border-rGrayLight w-1/6">
      <div class="w-28 truncate">{{ validatorName }}</div>
    </div>
    <div class="px-4 py-4 whitespace-nowrap text-sm text-rBlack text-center w-3/12">
      -
    </div>
    <div class="px-4 py-4 whitespace-nowrap text-sm text-rBlack text-center w-1/6">
      -
    </div>
    <div class="px-4 py-4 whitespace-nowrap text-sm text-rBlack flex items-center justify-center w-5/12">
      <span class="w-52 truncate">{{ validator.address.toString() }}</span>
      <click-to-copy :text="validator.address.toString()" />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import ClickToCopy from '@/components/ClickToCopy.vue'
import { Validator } from '@radixdlt/application'

export default defineComponent({
  components: {
    ClickToCopy
  },

  props: {
    validator: {
      type: Object as PropType<Validator>,
      required: true
    }
  },

  computed: {
    validatorName (): string {
      if (this.validator.name) return this.validator.name
      const address = this.validator.address.toString()
      return `${address.slice(0, 6)}...${address.slice(-5)}`
    },
    validatorAddress (): string {
      const address = this.validator.address.toString()
      return `${address.slice(0, 16)}...${address.slice(-13)}`
    }
  }
})
</script>
