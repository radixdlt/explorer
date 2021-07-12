<template>
  <div class="max-w-4xl mx-auto w-full p-5">
  </div>
</template>

<script lang="ts">
import { defineComponent, Ref } from 'vue'
import { ref } from '@nopr3d/vue-next-rx'
import { Subscription } from 'rxjs'
import { Radix, NetworkTransactionDemand, NetworkTransactionThroughput, Network } from '@radixdlt/application'

export default defineComponent({
  setup () {
    const throughput = ref(0) as Ref<number>
    const demand = ref(0) as Ref<number>
    const transactionHistory = ref({ transactions: [] })

    const radix = Radix
      .create({
        network: Network.STOKENET
      })
      .connect(process.env.VUE_APP_API || 'https://stokenet.radixdlt.com')

    const subs = new Subscription()

    radix.ledger.NetworkTransactionThroughput().subscribe((throughputData: NetworkTransactionThroughput) => {
      throughput.value = throughputData.tps
    }).add(subs)

    radix.ledger.NetworkTransactionDemand().subscribe((demandData: NetworkTransactionDemand) => {
      demand.value = demandData.tps
    }).add(subs)

    return {
      throughput, demand, transactionHistory
    }
  }
})
</script>
