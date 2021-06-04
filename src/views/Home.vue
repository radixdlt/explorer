<template>
  <div class="max-w-4xl mx-auto w-full p-5">
  </div>
</template>

<script lang="ts">
import { defineComponent, Ref } from 'vue'
import { ref } from '@nopr3d/vue-next-rx'
import { Subscription } from 'rxjs'
import { Radix, NetworkTransactionDemand, NetworkTransactionThroughput } from '@radixdlt/application'

export default defineComponent({
  setup () {
    const throughput = ref(0) as Ref<number>
    const demand = ref(0) as Ref<number>
    const transactionHistory = ref({ transactions: [] })

    const radix = Radix
      .create()
      .connect('https://releasenet.radixdlt.com/rpc')

    const subs = new Subscription()

    radix.ledger.networkTransactionThroughput().subscribe((throughputData: NetworkTransactionThroughput) => {
      throughput.value = throughputData.tps
    }).add(subs)

    radix.ledger.networkTransactionDemand().subscribe((demandData: NetworkTransactionDemand) => {
      demand.value = demandData.tps
    }).add(subs)

    return {
      throughput, demand, transactionHistory
    }
  }
})
</script>
