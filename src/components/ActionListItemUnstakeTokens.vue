<template>
  <div class="flex flex-row text-rGrayMed">
    <div class="flex flex-row flex-1 min-w-0">
      <div class="flex flex-row items-center w-36 mr-1">
        <img src="@/assets/unstakeTokens.svg" alt="receive tokens" />
        <span class="ml-2 text-sm">{{ $t('history.unstakeAction') }}</span>
      </div>
      <div><big-amount :amount="action.amount" class="text-rBlack"/> XRD</div>
    </div>
    <div class="flex flex-row min-w-0 text-left items-center">
      <span>{{ $t('history.validatorLabel') }}:</span> <router-link :to="validatorURL" class="text-rBlue ml-2 w-32 truncate min-w-0 font-mono">{{ shortenedAddress(action.validator.toString()) }}</router-link>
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
  },

  computed: {
    validatorURL (): string {
      return `/validators/${this.action.validator.toString()}`
    }
  }
})

export default ActionListItemUnstakeTokens
</script>
