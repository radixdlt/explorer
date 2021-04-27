<template>
  <template v-if="!tokenBalanceIsValid || !transactionHistoryIsValid">
    <h1 class="text-red-400">Error fetching account: {{ $route.params.id }}</h1>
    <pre class="bg-gray-100 p-4 rounded text-xs mt-4">{{ error }}</pre>
  </template>
  <template v-if="tokenBalanceIsValid">
    <h1>Account Balance: {{ $route.params.id }}</h1>
    <pre class="bg-gray-100 p-4 rounded text-xs mt-4 mb-8">{{ tokenBalances }}</pre>
  </template>
  <template v-if="transactionHistoryIsValid">
    <div class="max-w-4xl mx-auto">
      <h1>Recent Transactions</h1>
      <paginated-transactions :transactions="transactionHistory.transactions" />
    </div>
  </template>
</template>

<script lang="ts">
import { defineComponent, Ref } from 'vue'
import { ref } from '@nopr3d/vue-next-rx'
import { Radix, TokenBalances } from '@radixdlt/application'
import { Subscription } from 'rxjs'
import { useRoute } from 'vue-router'
import { AccountAddress } from '@radixdlt/account'
import PaginatedTransactions from '@/components/PaginatedTransactions.vue'

export default defineComponent({
  components: { PaginatedTransactions },
  setup () {
    const tokenBalances = ref(null) as Ref<TokenBalances | null>
    const transactionHistory = ref(null)
    const error = ref(null) as Ref<Error | null>
    const tokenBalanceIsValid = ref(false) as Ref<boolean>
    const transactionHistoryIsValid = ref(false) as Ref<boolean>
    const route = useRoute()
    const radix = Radix
      .create()
      .connect('https://releasenet.radixdlt.com/rpc')

    const subs = new Subscription()

    const address = AccountAddress.fromUnsafe(route.params.id.toString())
    if (address.isOk()) {
      console.log(address.value.toString())

      radix.ledger.tokenBalancesForAddress(address.value)
        .subscribe(
          (tokenBalancesRes) => {
            // tokenBalances.value = tokenBalancesRes.tokenBalances
            console.log('received', tokenBalancesRes)
            tokenBalanceIsValid.value = true
          },
          (e: Error) => console.warn(e)
        )
        .add(subs)

      radix.ledger.transactionHistory({
        address: address.value,
        size: 50
      })
        .subscribe(
          (transactionHistoryRes) => {
            transactionHistory.value = transactionHistoryRes
            console.log('received', transactionHistoryRes)
            transactionHistoryIsValid.value = true
          },
          (e: Error) => console.warn(e)
        )
        .add(subs)
    } else {
      error.value = address.error
    }

    return { tokenBalances, transactionHistory, tokenBalanceIsValid, transactionHistoryIsValid, error }
  }
})
</script>
