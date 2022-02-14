<template>
  <a
    class="group relative inline-flex font-light text-rGrayMark py-0.5 px-1 rounded borderself-end uppercase"
    :class="hasGreyBackground && 'bg-rGrayLight border border-rGray'"
    :href="tokenUrl"
  >
    {{ symbol }}
    <div class="absolute invisible group-hover:visible -mt-full bg-rGrayLightest text-rBlack bottom-full text-xs p-1 rounded-sm shadow border border-solid border-rGrayLight">
      {{ rriString }}
    </div>
  </a>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { getRRIExplorerUrl } from '@/helpers/urlHelpers'

const TokenSymbol = defineComponent({
  props: {
    hasGreyBackground: {
      type: Boolean,
      required: false
    },
    rriString: {
      type: String,
      required: true
    },
    symbol: {
      type: String,
      required: true
    }
  },

  computed: {
    tokenUrl (): string {
      return getRRIExplorerUrl(this.rriString)
    }
  }
})

export default TokenSymbol
</script>
