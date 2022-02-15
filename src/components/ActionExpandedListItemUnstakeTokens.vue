<template>
  <dl class="border border-rGray rounded-md bg-white mb-5">
    <div class="grid grid-cols-4 gap-4">
      <dt class="py-4 py-5 text-sm font-light text-rGrayDark text-right">
        {{ $t('transaction.typeLabel') }}
      </dt>
      <dd class="py-4 py-5 font-light mt-1 border-b border-rGray text-sm text-rBlack mt-0 col-span-3 inline-flex items-center">
        {{ action.type  }}
      </dd>
    </div>
    <div class="grid grid-cols-4 gap-4">
      <dt class="py-4 py-5  text-sm font-light text-rGrayDark text-right">
        {{ $t('transaction.fromLabel') }}
      </dt>
      <dd class="py-4 py-5 font-light mt-1 border-b border-rGray text-sm text-rBlack mt-0 col-span-3 flex flex-row overflow-x-auto">
        <router-link class="text-rBlue font-mono" :to="`/accounts/${action.to_account.toString()}`">{{ action.to_account.toString() }}</router-link>
        <click-to-copy :text="action.to_account.toString()" />
      </dd>
    </div>
    <div class="grid grid-cols-4 gap-4">
      <dt class="py-4 py-5  text-sm font-light text-rGrayDark text-right">
        {{ $t('transaction.validatorLabel') }}
      </dt>
      <dd class="py-4 py-5 font-light mt-1 border-b border-rGray text-sm text-rBlack mt-0 col-span-3 flex flex-row overflow-x-auto font-mono">
        <router-link class="text-rBlue font-mono" :to="`/validators/${action.from_validator.toString()}`">{{ action.from_validator.toString() }}</router-link>
        <click-to-copy :text="action.from_validator.toString()" />
      </dd>
    </div>
    <div class="grid grid-cols-4 gap-4">
      <dt class="py-4 py-5 text-sm font-light text-rGrayDark flex flex-row items-center justify-end">
        {{ $t('transaction.amountLabel') }}
      </dt>
      <dd class="py-4 py-5  font-light mt-1 text-sm text-rBlack mt-0 col-span-3 flex flex-row items-center overflow-x-auto">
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
import { ExecutedUnstakeTokensAction } from '@radixdlt/application'
import ClickToCopy from '@/components/ClickToCopy.vue'
import BigAmount from '@/components/BigAmount.vue'
import TokenSymbol from '@/components/TokenSymbol.vue'

const ActionExpandedListItemUnstakeTokens = defineComponent({
  components: {
    BigAmount,
    ClickToCopy,
    TokenSymbol
  },

  props: {
    action: {
      type: Object as PropType<ExecutedUnstakeTokensAction>,
      required: true
    }
  }
})

export default ActionExpandedListItemUnstakeTokens
</script>
