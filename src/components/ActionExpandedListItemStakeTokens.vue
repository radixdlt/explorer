<template>
  <dl class="border border-rGray rounded-md bg-white mb-5">
    <div class="grid grid-cols-4 gap-4">
      <dt class="py-5 text-sm font-light text-rGrayDarker text-right">
        {{ $t('transaction.typeLabel') }}
      </dt>
      <dd class="py-5 font-light border-b border-rGray text-sm text-rBlack mt-0 col-span-3 inline-flex items-center">
        {{ action.type  }}
      </dd>
    </div>
    <div class="grid grid-cols-4 gap-4">
      <dt class="py-5 text-sm font-light text-rGrayDarker text-right">
        {{ $t('transaction.fromLabel') }}
      </dt>
      <dd class="py-5 font-light border-b border-rGray text-sm text-rBlack mt-0 col-span-3 flex flex-row overflow-x-auto">
        <router-link class="text-rBlue font-mono" :to="`/accounts/${action.from_account.toString()}`">{{ action.from_account.toString() }}</router-link>
        <click-to-copy :text="action.from_account.toString()" />
      </dd>
    </div>
    <div class="grid grid-cols-4 gap-4">
      <dt class="py-5 text-sm font-light text-rGrayDarker text-right">
        {{ $t('transaction.validatorLabel') }}
      </dt>
      <dd class="py-5 font-light border-b border-rGray text-sm text-rBlack mt-0 col-span-3 flex flex-row overflow-x-auto font-mono">
        <router-link class="text-rBlue font-mono" :to="`/validators/${action.to_validator.toString()}`">{{ action.to_validator.toString() }}</router-link>
        <click-to-copy :text="action.to_validator.toString()" />
      </dd>
    </div>
    <div class="grid grid-cols-4 gap-4">
      <dt class="py-5 text-sm font-light text-rGrayDarker flex flex-row items-center justify-end">
        {{ $t('transaction.amountLabel') }}
      </dt>
      <dd class="py-5 font-light text-sm text-rBlack mt-0 col-span-3 flex flex-row items-center overflow-x-auto">
        <big-amount :amount="action.amount" :format="false" class="text-2xl mr-4 font-thin" />
        <token-symbol
          :hasGreyBackground="true"
          :symbol="action.rri.name.toUpperCase()"
          :rri="action.rri.toString()"
        >
        </token-symbol>
      </dd>
    </div>
  </dl>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { ExecutedStakeTokensAction } from '@radixdlt/application'
import ClickToCopy from '@/components/ClickToCopy.vue'
import BigAmount from '@/components/BigAmount.vue'
import TokenSymbol from '@/components/TokenSymbol.vue'

const ActionExpandedListItemStakeTokens = defineComponent({
  components: {
    BigAmount,
    ClickToCopy,
    TokenSymbol
  },

  props: {
    action: {
      type: Object as PropType<ExecutedStakeTokensAction>,
      required: true
    }
  }
})

export default ActionExpandedListItemStakeTokens
</script>
