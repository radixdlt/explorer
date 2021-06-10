<template>
  <div class="flex flex-row text-rGrayMed">
    <div class="flex flex-row flex-1 min-w-0">
      <div class="flex flex-row items-center w-36 mr-1">
        <img src="@/assets/unstakeTokens.svg" alt="receive tokens" />
        <span class="ml-2 text-sm">{{ $t('history.unstakeAction') }}</span>
      </div>
      <div><big-amount :amount="action.amount" class="text-rBlack"/> XRD</div>
    </div>
    <div class="flex flex-row min-w-0 text-right items-center">
      {{ $t('history.validatorLabel') }}: <span class="w-32 truncate mr-4">{{ shortenedAddress(action.validator.toString()) }}</span>
      <click-to-copy :text="action.validator.toString()" />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { ExecutedUnstakeTokensAction } from '@radixdlt/application'
import ClickToCopy from '@/components/ClickToCopy.vue'
import BigAmount from '@/components/BigAmount.vue'

const ActionListItemUnstakeTokens = defineComponent({
  components: {
    ClickToCopy,
    BigAmount
  },

  props: {
    action: {
      type: Object as PropType<ExecutedUnstakeTokensAction>,
      required: true
    },
    index: {
      type: Number,
      required: true
    }
  },

  methods: {
    shortenedAddress (address: string): string {
      return `${address.slice(0, 6)}...${address.slice(-5)}`
    }
  }
})

export default ActionListItemUnstakeTokens
</script>
