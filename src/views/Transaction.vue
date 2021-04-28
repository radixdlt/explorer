<template>
  <template v-if="error">
    {{ $t('error.default') }}
  </template>
  <template v-else-if="loading">
    <div class="flex justify-center py-10">
      <loading-icon class="text-rGrayDark" />
    </div>
  </template>
  <template v-else>
    <div class="max-w-4xl mx-auto py-8 px-5">
      <div class="bg-rOffwhite border border-rGray rounded-md py-5 p-0 mb-5">
        <dl class="divide-y divide-gray-200">
          <div class="py-5 grid grid-cols-4 gap-4">
            <dt class="text-sm font-light text-rGrayDark text-right">
              {{ $t('transaction.transactionIdLabel') }}
            </dt>
            <dd class="font-light text-sm text-rBlack mt-0 col-span-3 inline-flex items-center overflow-x-scroll">
              <click-to-copy :text="transaction.txID.toString()" class="text-rGrayDark flex-row-reverse justify-end">
                {{transaction.txID.toString()}}
              </click-to-copy>
            </dd>
          </div>
          <div class="py-5 grid grid-cols-4 gap-4">
            <dt class="text-sm font-light text-rGrayDark text-right">
              {{ $t('transaction.dateLabel') }}
            </dt>
            <dd class="font-light text-sm text-rBlack mt-0 col-span-3">
              {{ sentAt }}
            </dd>
          </div>
          <div class="py-5 grid grid-cols-4 gap-4">
            <dt class="text-sm font-light text-rGrayDark text-right">
              {{ $t('transaction.feeLabel') }}
            </dt>
            <dd class="font-light text-sm text-rBlack mt-0 col-span-3">
              <big-amount :amount="transaction.fee" />
            </dd>
          </div>
        </dl>
      </div>

      <div v-for="(action, i) in transaction.actions" :key="i">
        <action-expanded-list-item-transfer-tokens
          v-if="action.type === 'TokenTransfer'"
          :action="action"
        />
        <action-expanded-list-item-stake-tokens
          v-else-if="action.type === 'StakeTokens'"
          :action="action"
        />
      </div>
    </div>
  </template>
</template>

<script lang="ts">
import { defineComponent, Ref, onUnmounted } from 'vue'
import { ref } from '@nopr3d/vue-next-rx'
import { SimpleExecutedTransaction, Radix, TransactionIdentifier } from '@radixdlt/application'
import { Subscription } from 'rxjs'
import { useRoute, useRouter } from 'vue-router'
import { DateTime } from 'luxon'
import ClickToCopy from '@/components/ClickToCopy.vue'
import BigAmount from '@/components/BigAmount.vue'
import ActionExpandedListItemStakeTokens from '@/components/ActionExpandedListItemStakeTokens.vue'
import ActionExpandedListItemTransferTokens from '@/components/ActionExpandedListItemTransferTokens.vue'
import LoadingIcon from '@/components/LoadingIcon.vue'

export default defineComponent({
  components: {
    ActionExpandedListItemStakeTokens,
    ActionExpandedListItemTransferTokens,
    BigAmount,
    ClickToCopy,
    LoadingIcon
  },
  setup () {
    const transaction = ref(null)
    const error: Ref<Error | null> = ref(null)
    const loading: Ref<boolean> = ref(true)
    const route = useRoute()
    const router = useRouter()
    const radix = Radix
      .create()
      .connect('https://betanet.radixdlt.com/rpc')

    const subs = new Subscription()

    try {
      // Wrap this in a try/catch because .create will throw an error with an invalid hex string
      const identifier = TransactionIdentifier.create(route.params.id.toString())
      if (identifier.isOk()) {
        radix.ledger.lookupTransaction(identifier.value)
          .subscribe((txs: SimpleExecutedTransaction) => {
            transaction.value = txs
            loading.value = false
          },
          (e: Error) => {
            error.value = e
          }
          )
          .add(subs)
      } else {
        router.push({ path: '/404', query: { term: route.params.id } })
      }
    } catch (error) {
      router.push({ path: '/404', query: { term: route.params.id } })
    }

    onUnmounted(() => subs.unsubscribe())

    return { transaction, error, loading }
  },

  computed: {
    sentAt (): string {
      return DateTime.fromJSDate(this.transaction.sentAt).toLocaleString(DateTime.DATETIME_SHORT)
    }
  }
})
</script>
