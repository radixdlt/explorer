<template>
  <div class="flex flex-row text-rGrayMed">
    <div class="flex flex-row flex-1 items-center">
      <div v-if="isRecipient" class="flex flex-row items-center w-24">
        <img src="@/assets/receiveTokens.svg" alt="receive tokens" />
        <span class="ml-2 text-sm">{{ $t('history.receivedAction') }}</span>
      </div>
      <div v-if="!isRecipient" class="flex flex-row items-center w-24">
        <img src="@/assets/sendTokens.svg" alt="send tokens" />
        <span class="ml-2 text-sm">{{ $t('history.sentAction') }}</span>
      </div>
      <div><big-amount :amount="action.amount" class="text-rBlack"/> {{ this.action.rri.name.toUpperCase() }}</div>
    </div>
    <div class="flex flex-col items-end">
      <div v-if="!isRecipient" class="flex flex-row flex-1 min-w-0">
        <span>{{ $t('history.toLabel') }}:</span> <router-link :to="toAddress" class="text-rBlue ml-2 w-32 truncate min-w-0 font-mono">{{ shortenedAddress(action.to.toString()) }}</router-link>
        <click-to-copy :text="action.to.toString()" />
      </div>
      <div v-if="isRecipient" class="flex flex-row flex-1 min-w-0">
        <span>{{ $t('history.fromLabel') }}:</span> <router-link :to="fromAddress" class="text-rBlue ml-2 w-32 truncate min-w-0 font-mono">{{ shortenedAddress(action.from.toString()) }}</router-link>
        <click-to-copy :text="action.from.toString()" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { ExecutedTransferTokensAction } from '@radixdlt/application'
import ClickToCopy from '@/components/ClickToCopy.vue'
import BigAmount from '@/components/BigAmount.vue'
import { AccountAddressT } from '@radixdlt/account'

const ActionListItemTransferTokens = defineComponent({
  components: {
    BigAmount,
    ClickToCopy
  },

  props: {
    action: {
      type: Object as PropType<ExecutedTransferTokensAction>,
      required: true
    },
    index: {
      type: Number,
      required: true
    },
    activeAddress: {
      type: Object as PropType<AccountAddressT>,
      required: false
    }
  },

  computed: {
    toAddress (): string {
      return `/accounts/${this.action.to.toString()}`
    },

    isRecipient (): boolean {
      if (!this.activeAddress) return false
      return this.action.to.toString() === this.activeAddress.toString()
    },

    fromAddress (): string {
      return `/accounts/${this.action.from.toString()}`
    }
  },

  methods: {
    shortenedAddress (address: string): string {
      return `${address.slice(0, 6)}...${address.slice(-5)}`
    }
  }
})

export default ActionListItemTransferTokens
</script>
