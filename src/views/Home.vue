<template>
  <div class="max-w-4xl mx-auto w-full py-5">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
      <div class="rounded-md border-rGray border p-3 flex items-center">
        <dd class="text-5xl font-extralight leading-none text-rBlack pr-4 border-r border-rGray mr-4 py-3">{{throughput}}</dd>
        <dt class="text-rGrayDark text-sm"><span class="font-medium">Throughput</span><br/><span class="font-normal">Transactions/Second</span></dt>
      </div>
      <div class="rounded-md border-rGray border p-3 flex items-center">
        <dd class="text-5xl font-extralight leading-none text-rBlack pr-4 border-r border-rGray mr-4 py-3">{{demand}}</dd>
        <dt class="text-rGrayDark text-sm"><span class="font-medium">Demand</span><br/><span class="font-normal">Transactions/Second</span></dt>
      </div>
    </div>
  </div>
  <div>
    <p class="text-sm mt-12">
      Try this <router-link to="/accounts/brx1qsp55ne3mk0868c2qgw7k2l2c7a4ygdu38y6q8sqxc9khnd3xdhycus6q0hrn">account</router-link>
    </p>
    <p class="text-sm">
      Try this <router-link to="/transactions/253e47491a1659ef7874d92e4e3f627001ee2efe6530de09ae853dd9b3ab9b25">transaction</router-link>
    </p>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup () {
    const throughput = ref(700)
    const demand = ref(600)

    return {
      throughput, demand
    }
  }
})
</script>
