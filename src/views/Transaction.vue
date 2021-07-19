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
      <div class="bg-rOffwhite border border-rGray rounded-md mb-5">
        <dl class="divide-y divide-gray-200">
          <div class="py-5 grid grid-cols-4 gap-4">
            <dt class="text-sm font-light text-rGrayDarker text-right">
              {{ $t('transaction.transactionIdLabel') }}
            </dt>
            <dd class="font-light text-sm text-rBlack mt-0 col-span-3 inline-flex items-center overflow-x-auto font-mono">
              <click-to-copy :text="transaction.txID.toString()" class="text-rGrayDark flex-row-reverse justify-end">
                {{transaction.txID.toString()}}
              </click-to-copy>
            </dd>
          </div>
          <div class="py-5 grid grid-cols-4 gap-4">
            <dt class="text-sm font-light text-rGrayDarker text-right">
              {{ $t('transaction.dateLabel') }}
            </dt>
            <dd class="font-light text-sm text-rBlack mt-0 col-span-3">
              {{ sentAt }}
            </dd>
          </div>
          <div v-if="messageState" class="py-5 grid grid-cols-4 gap-4">
            <dt class="text-sm font-light text-rGrayDarker text-right">
              {{ $t('transaction.messageLabel') }}
            </dt>
            <dd class="font-light text-sm text-rBlack mt-0 col-span-3">
              <span v-if="messageState == 'plaintext'">{{ transaction.message }}</span>
              <span v-if="messageState == 'encrypted'" class="text-rGrayDarker italic">Encrypted message</span>
            </dd>
          </div>

          <div class="py-5 grid grid-cols-4 gap-4">
            <dt class="text-sm font-light text-rGrayDarker text-right">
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
        <action-expanded-list-item-unstake-tokens
          v-else-if="action.type === 'UnstakeTokens'"
          :action="action"
        />
        <action-expanded-list-item-other
          v-else-if="action.type === 'Other'"
          :action="action"
        />
      </div>
    </div>
  </template>
</template>

<script lang="ts">
import { defineComponent, Ref, onUnmounted, watch } from 'vue'
import { ref } from '@nopr3d/vue-next-rx'
import { SimpleExecutedTransaction, Radix, TransactionIdentifier, TransactionIdentifierT, Network, Message } from '@radixdlt/application'
import { ReplaySubject, Subscription } from 'rxjs'
import { useRoute, useRouter } from 'vue-router'
import { DateTime } from 'luxon'
import ClickToCopy from '@/components/ClickToCopy.vue'
import BigAmount from '@/components/BigAmount.vue'
import ActionExpandedListItemStakeTokens from '@/components/ActionExpandedListItemStakeTokens.vue'
import ActionExpandedListItemUnstakeTokens from '@/components/ActionExpandedListItemUnstakeTokens.vue'
import ActionExpandedListItemTransferTokens from '@/components/ActionExpandedListItemTransferTokens.vue'
import ActionExpandedListItemOther from '@/components/ActionExpandedListItemOther.vue'
import LoadingIcon from '@/components/LoadingIcon.vue'
import { mergeMap } from 'rxjs/operators'

export default defineComponent({
  components: {
    ActionExpandedListItemStakeTokens,
    ActionExpandedListItemUnstakeTokens,
    ActionExpandedListItemTransferTokens,
    ActionExpandedListItemOther,
    BigAmount,
    ClickToCopy,
    LoadingIcon
  },

  props: {
    transactionId: {
      type: String,
      required: true
    }
  },

  setup (props) {
    const transaction = ref(null)
    const error: Ref<Error | null> = ref(null)
    const loading: Ref<boolean> = ref(true)
    const route = useRoute()
    const router = useRouter()
    const radix = Radix
      .create({
        network: Network.STOKENET
      })
      .connect(process.env.VUE_APP_API || 'https://stokenet.radixdlt.com')

    const subs = new Subscription()
    const identifier = new ReplaySubject<TransactionIdentifierT>()

    try {
      // Wrap this in a try/catch because .create will throw an error with an invalid hex string
      const initialIdentifier = TransactionIdentifier.create(props.transactionId.toString())
      if (initialIdentifier.isOk()) {
        identifier.next(initialIdentifier.value)
        loading.value = true
      } else router.push({ path: '/404', query: { term: props.transactionId } })

      // Update account and address values if the url params change
      watch(() => props.transactionId, (id) => {
        const newIdentifier = TransactionIdentifier.create(id.toString())
        if (newIdentifier.isOk()) {
          identifier.next(newIdentifier.value)
          loading.value = true
        } else router.push({ path: '/404', query: { term: route.params.id } })
      })
    } catch (error) {
      router.push({ path: '/404', query: { term: props.transactionId } })
    }

    identifier
      .pipe((mergeMap((identifier: TransactionIdentifierT) =>
        radix.ledger.lookupTransaction(identifier)
      )))
      .subscribe((txs: SimpleExecutedTransaction) => {
        transaction.value = txs
        loading.value = false
      },
      (e: Error) => {
        error.value = e
      }
      )
      .add(subs)

    onUnmounted(() => subs.unsubscribe())

    return { transaction, error, loading }
  },

  computed: {
    sentAt (): string {
      return DateTime.fromJSDate(this.transaction.sentAt).toLocaleString(DateTime.DATETIME_SHORT)
    },

    messageState (): string | null {
      if (!this.transaction.message) { return null }
      if (Message.isEncrypted(this.transaction.message)) { return 'encrypted' }
      return 'plaintext'
    },

    showMessageLock (): boolean {
      return this.messageState === 'encrypted'
    }
  }
})
</script>
