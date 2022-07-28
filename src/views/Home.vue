<template>
<!-- heading -->
  <div class="max-w-4xl mx-auto w-full p-5">
    <h1 class="mt-8">{{ $t('wallet.recentTransactions')}}</h1>
  </div>
</template>

<script lang="ts">
import { ComputedRef, defineComponent, Ref, watch, ref, computed } from 'vue'
import { Token, Amount, AmountT, AccountAddress, Network, AccountAddressT, SimpleExecutedTransaction, TransactionHistoryRequestInput, ExecutedTransferTokensAction, ExecutedUnstakeTokensAction, ExecutedStakeTokensAction, ExecutedOtherAction, ExecutedAction, ExecutedTransaction } from '@radixdlt/application'
import useRadix from '@/composables/useRadix'
import { useRouter } from 'vue-router'
import { firstValueFrom } from 'rxjs'
import ClickToCopy from '@/components/ClickToCopy.vue'
import LoadingIcon from '@/components/LoadingIcon.vue'
import PaginatedTransactions from '@/components/PaginatedTransactions.vue'
import BigAmount, { asBigNumber } from '@/components/BigAmount.vue'
import { Decoded } from '@radixdlt/application/dist/api/open-api/_types'
import Observed from '@/helpers/observed'

const PAGE_SIZE = 30

const zero = Amount.fromUnsafe(0)._unsafeUnwrap()

export default defineComponent({
  components: {
  },

  props: {
  },

  setup () {
    // const networkValue = ref('') as Ref<Network>
    const { radix, nativeToken, network } = useRadix()
    const router = useRouter()
    const networkValue = network.value
    console.log(network.value)
    const address: Ref<AccountAddressT | null> = ref(null)

    const fetchDataForHome = async (cursor?: string) => {
      if (!network.value) return
      // do i need params ?
      // const params = { size: PAGE_SIZE, networkValue, cursor }
      const data = await firstValueFrom(radix.ledger.recentTransactions({ network: networkValue }))
      console.log(data)
    }

    try {
      fetchDataForHome()
    } catch (e) {
      console.log(e.message)
    }

    return {
      fetchDataForHome
    }
  }
})
</script>
