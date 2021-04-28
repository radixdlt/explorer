<template>
  <div>
    <transaction-list-item
      v-for="(txn, i) in transactions"
      :key="i"
      :transaction="txn"
      :index="i"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { ExecutedTransaction } from '@radixdlt/application'
import TransactionListItem from '@/components/TransactionListItem.vue'

export default defineComponent({
  components: {
    TransactionListItem
  },
  props: {
    transactions: {
      type: Array as PropType<Array<ExecutedTransaction>>,
      required: true,
      default: []
    }
  }
})
</script>
