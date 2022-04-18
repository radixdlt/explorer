<template>
  <div class="flex flex-row text-rGrayMed">
    <div class="md:flex flex-row flex-1 min-w-0">
      <div class="flex flex-row items-center w-36 mr-1">
        <img src="@/assets/unstakeTokens.svg" alt="receive tokens" />
        <span class="ml-2 text-sm">{{ $t('history.unstakeAction') }}</span>
      </div>
      <div>
        <big-amount :amount="action.amount" class="text-rBlack" />
        <token-symbol
          :hasGreyBackground="false"
          :symbol="action.rri.name.toUpperCase()"
          :rri="action.rri.toString()"
        >
        </token-symbol>
      </div>
    </div>
    <!-- desktop -->
    <div class="hidden md:flex flex-row min-w-0 text-left items-center text-sm">
      <span>{{ $t('history.validatorLabel') }}:</span>
      <router-link
        :to="validatorURL"
        class="text-rBlue ml-2 w-32 min-w-0 font-mono"
        >{{ shortenedAddress }}</router-link
      >
      <click-to-copy :text="action.from_validator.toString()" />
    </div>
    <!-- mobile -->
    <div class="md:hidden min-w-0 inline text-left items-center text-sm">
      <span>{{ $t('history.validatorLabel') }}:</span>
      <br />
      <div class="flex">
      <router-link
        :to="validatorURL"
        class="text-rBlue w-32 min-w-0 font-mono pt-1"
        >{{ shortenedAddress }}</router-link
      >
      <click-to-copy :text="action.from_validator.toString()" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { ExecutedUnstakeTokensAction } from '@radixdlt/application'
import ClickToCopy from '@/components/ClickToCopy.vue'
import BigAmount from '@/components/BigAmount.vue'
import { formatValidatorAddressForDisplay } from '@/helpers/formatter'
import TokenSymbol from '@/components/TokenSymbol.vue'

const ActionListItemUnstakeTokens = defineComponent({
  components: {
    ClickToCopy,
    BigAmount,
    TokenSymbol
  },

  props: {
    action: {
      type: Object as PropType<ExecutedUnstakeTokensAction>,
      required: true
    },
    index: {
      type: Number,
      required: true
    }
  },

  computed: {
    validatorURL (): string {
      return `/validators/${this.action.from_validator.toString()}`
    },

    shortenedAddress (): string {
      return formatValidatorAddressForDisplay(this.action.from_validator)
    }
  }
})

export default ActionListItemUnstakeTokens
</script>
