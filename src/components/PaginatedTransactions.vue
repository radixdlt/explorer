<template>
  <div>
    <transaction-list-item
      v-for="(txn, i) in transactions"
      :key="i"
      :transaction="txn"
      :activeAddress="activeAddress"
      :index="i"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { ExecutedTransaction } from '@radixdlt/application'
import TransactionListItem from '@/components/TransactionListItem.vue'
import { AccountAddressT } from '@radixdlt/account'

export default defineComponent({
  components: {
    TransactionListItem
  },
  props: {
    transactions: {
      type: Array as PropType<Array<ExecutedTransaction>>,
      required: true,
      default: () => []
    },
    activeAddress: {
      type: Object as PropType<AccountAddressT>,
      required: false
    }
  }
})
</script>
