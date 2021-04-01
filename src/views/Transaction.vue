<template>
  <template v-if="isValid">
    <h1>Transaction: {{ $route.params.id }}</h1>
    <pre class="bg-gray-100 p-4 rounded text-xs mt-4">{{ transaction }}</pre>
  </template>
  <template v-else>
    <h1 class="text-red-400">Error fetching transaction: {{ $route.params.id }}</h1>
    <pre class="bg-gray-100 p-4 rounded text-xs mt-4">{{ error }}</pre>
  </template>
</template>

<script lang="ts">
import { defineComponent, Ref } from 'vue'
import { ref } from '@nopr3d/vue-next-rx'
import { Radix, ExecutedTransaction, TransactionIdentifier } from '@radixdlt/application'
import { Subscription } from 'rxjs'
import { mockedAPI } from '@/mockRadix'
import { useRoute } from 'vue-router'

export default defineComponent({
  setup () {
    const transaction = ref(null) as Ref<ExecutedTransaction | null>
    const error = ref(null) as Ref<Error | null>
    const isValid = ref(false) as Ref<boolean>
    const route = useRoute()
    const radix = Radix
      .create()
      .__withAPI(mockedAPI)

    const subs = new Subscription()

    try {
      // Wrap this in a try/catch because .create will throw an error with an invalid hex string
      const identifier = TransactionIdentifier.create(route.params.id.toString())
      if (identifier.isOk()) {
        radix.ledger.lookupTransaction(identifier.value)
          .subscribe((txs: ExecutedTransaction) => {
            transaction.value = txs
            isValid.value = true
          },
          (e: Error) => console.warn(e)
          )
          .add(subs)
      } else {
        error.value = identifier.error
      }
    } catch (error) {
      error.value = error
    }

    return { transaction, isValid, error }
  }
})
</script>
