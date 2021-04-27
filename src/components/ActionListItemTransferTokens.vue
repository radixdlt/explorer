<template>
  <div class="flex flex-row text-rGrayMed">
    <div class="flex flex-row flex-1 items-center">
      <!-- <div v-if="isRecipient" class="flex flex-row items-center w-24">
        <img src="@/assets/receiveTokens.svg" alt="receive tokens" />
        <span class="ml-2 text-sm">{{ $t('history.receivedAction') }}</span>
      </div> -->
      <div class="flex flex-row items-center w-24">
        <img src="@/assets/sendTokens.svg" alt="send tokens" />
        <span class="ml-2 text-sm">{{ $t('history.sentAction') }}</span>
      </div>
      <div><big-amount :amount="action.amount" class="text-rBlack"/> {{ this.action.rri.name.toUpperCase() }}</div>
    </div>
    <div v-if="index === 0" class="flex flex-col items-end">
      <div class="flex flex-row flex-1 min-w-0">
        <span>{{ $t('history.toLabel') }}:</span> <router-link :to="toAddress" class="text-rBlue ml-2 w-32 truncate min-w-0">{{ action.to.toString() }}</router-link>
        <click-to-copy :text="action.to.toString()" />
      </div>
      <div class="flex flex-row flex-1 min-w-0">
        <span>{{ $t('history.fromLabel') }}:</span> <router-link :to="fromAddress" class="text-rBlue ml-2 w-32 truncate min-w-0">{{ action.from.toString() }}</router-link>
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
    }
  },

  computed: {
    toAddress (): string {
      return `/accounts/${this.action.to.toString()}`
    },

    fromAddress (): string {
      return `/accounts/${this.action.from.toString()}`
    }
  }
})

export default ActionListItemTransferTokens
</script>
