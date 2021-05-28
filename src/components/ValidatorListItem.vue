<template>
  <div class="bg-white divide-y divide-gray-200 flex items-center border-l border-r border-solid border-rGrayLightest">
    <a v-if="this.validator.infoURL" :href="this.validator.infoURL" target="__blank" class="px-4 py-4 whitespace-nowrap bg-rOffwhite border-l border-r border-solid border-rGrayLight w-1/4">
      <div class="w-36 text-sm font-medium text-rBlue">{{ validatorName }}</div>
    </a>
    <div v-else class="px-4 py-4 whitespace-nowrap bg-rOffwhite border-l border-r border-solid border-rGrayLight w-1/4">
      <div v-if="this.validator.name" class="w-36 text-sm font-medium text-rBlack">{{ validatorName }}</div>
      <div v-else class="w-36 text-sm text-rBlack italic">{{ validatorName }}</div>
    </div>
    <div class="px-4 py-4 whitespace-nowrap text-sm text-rBlack text-right w-3/12 flex items-center">
      <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.04883 4.93512V3.79987C2.04883 2.25355 3.30238 1 4.8487 1C6.39502 1 7.64857 2.25355 7.64857 3.79987V4.93512" stroke="#7A99AC" stroke-width="1.5" stroke-miterlimit="10"/>
        <path d="M1 11.3997V4.84432H2.13447H7.58739H8.72185V11.0552H2.60558" stroke="#7A99AC" stroke-width="1.5" stroke-miterlimit="10"/>
      </svg>
      <span class="text-rGrayDark ml-1">
        Stake
      </span>
      <span class="text-rBlack ml-2"> {{ displayAmount }} </span>
      <span class="text-rGrayDark ml-1"> ({{ percentStaked }}%) </span>
    </div>
    <div class="px-4 py-4 whitespace-nowrap text-sm text-rBlack text-center w-1/6">
      -
    </div>
    <div class="px-4 py-4 whitespace-nowrap text-sm text-rBlack flex items-center justify-end w-1/3">

      <a :href="validatorURL" class="w-52 text-rBlue"> {{ validatorAddress }}</a>
      <click-to-copy :text="validator.address.toString()" />
      <svg v-if="validator.isExternalStakeAccepted" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" class="ml-4">
        <circle cx="7" cy="7" r="6.5" transform="rotate(90 7 7)" fill="#00C389" stroke="#00C389"/>
        <path d="M6.00061 10.4128L3.5 7.9121L4.24235 7.16968L5.94181 8.86893L9.94665 4.2L10.7437 4.88362L6.00061 10.4128Z" fill="white"/>
      </svg>
      <svg v-else width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="7" cy="7" r="6.5" transform="rotate(90 7 7)" fill="#EF4136" stroke="#EF4136"/>
        <rect x="4" y="5" width="1" height="7" transform="rotate(-45 4 5)" fill="white"/>
        <rect x="8.94971" y="4.29289" width="1" height="7" transform="rotate(45 8.94971 4.29289)" fill="white"/>
      </svg>
    </div>
    <div class="px-4 py-5 whitespace-nowrap text-sm text-rBlack flex items-center justify-end bg-rOffwhite">
      <a :href="validatorURL">
        <svg width="13" height="13" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3.66797 3.60429H10.9101V10.8464" stroke="#7A99AC" stroke-miterlimit="10"/>
          <path d="M10.9096 3.60429L3.60449 10.9095" stroke="#7A99AC" stroke-miterlimit="10"/>
        </svg>
      </a>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import ClickToCopy from '@/components/ClickToCopy.vue'
import { Validator } from '@radixdlt/application'
import BigNumber from 'bignumber.js'

export default defineComponent({
  components: {
    ClickToCopy
  },

  props: {
    validator: {
      type: Object as PropType<Validator>,
      required: true
    },
    percentStaked: {
      type: String,
      required: true
    }
  },

  computed: {
    validatorName (): string {
      if (this.validator.name) return this.validator.name
      return 'No name provided'
    },
    validatorAddress (): string {
      const address = this.validator.address.toString()
      return `${address.slice(0, 11)}...${address.slice(-11)}`
    },
    validatorURL (): string {
      return `/#/validators/${this.validator.address.toString()}`
    },
    displayAmount (): string {
      const bigNumber = new BigNumber(this.validator.totalDelegatedStake.toString())
      const shiftedAmount = bigNumber.shiftedBy(-18) // Atto
      const bigOne = new BigNumber(1)
      const bigZero = new BigNumber(0)
      if (shiftedAmount.isGreaterThan(bigOne)) {
        return shiftedAmount.toFormat(0)
      } else if (shiftedAmount.isGreaterThan(bigZero)) {
        return '< 1'
      } else {
        return '0'
      }
    }
  }
})
</script>
