<template>
  <div class="max-w-4xl mx-auto w-full p-5">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div class="rounded-md border-rGray border p-3 flex items-center">
        <dd class="text-lg font-extralight leading-none text-rBlack pr-4 border-r border-rGray mr-4 py-3">Coming<br/>Soon</dd>
        <dt class="text-rGrayDark text-sm"><span class="font-medium">Throughput</span><br/><span class="font-normal">Transactions/Second</span></dt>
      </div>
      <div class="rounded-md border-rGray border p-3 flex items-center">
        <dd class="text-lg font-extralight leading-none text-rBlack pr-4 border-r border-rGray mr-4 py-3">Coming<br/>Soon</dd>
        <dt class="text-rGrayDark text-sm"><span class="font-medium">Demand</span><br/><span class="font-normal">Transactions/Second</span></dt>
      </div>
    </div>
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
