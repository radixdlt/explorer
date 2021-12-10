<template>
  <template v-if="error">
    {{ $t('error.default') }}
  </template>
  <div v-else-if="isValidatorLoading && isValidatorsLoading" class="flex justify-center my-12">
    <loading-icon class="text-rGrayDark" />
  </div>

  <div v-else class="flex flex-col max-w-4xl mx-auto py-6 px-5">
    <div class="py-5">
      <div v-if="validator.address">
        <h1 class="flex justify-between block w-full">
          <div>
            <span class="text-rGrayDark pr-5">{{ $t('validator.validatorHeaderIDLabel') }}:</span>
            <span class="text-rGrayDarkest font-medium font-mono truncate">{{ validator.address.toString() }}</span>
          </div>
          <div class="flex text-rGrayDark text-xs items-center">
            <click-to-copy :text="validator.address.toString()">
              <span>{{ $t('wallet.copyAddress') }}</span>
            </click-to-copy>
          </div>
        </h1>
      </div>
      <div v-else class="text-left text-xl lg:w-1/2">
        {{ $t('validator.noNameProvided') }}
      </div>
    </div>
    <div class="bg-rOffwhite border border-rGray rounded-md p-0" v-if="validator">
      <dl class="divide-y divide-gray-200">
        <div class="py-5 grid grid-cols-4 gap-4">
          <dt class="text-sm font-light text-rGrayDarker text-right">
            {{ $t('validator.validatorUrlLabel') }}
          </dt>
          <dd class="font-light text-sm text-rBlack mt-0 col-span-3 inline-flex items-center">
              <Tooltip
                v-if="validator.infoURL && validatedValidatorUrl"
                textKey="validators.validatorWarning"
                :isWarning="true"
                :leftmost="true"
              >
                <a :href="validator.infoURL" target="__blank" class="text-rBlue block -my-2">
                  {{validator.infoURL.toString()}}
                </a>
              </Tooltip>
            <span v-else> - </span>
          </dd>
        </div>
        <div class="py-5 grid grid-cols-4 gap-4">
          <dt class="text-sm font-light text-rGrayDarker text-right">
            {{ $t('validator.validatorNameLabel') }}
          </dt>
          <dd class="font-light text-sm text-rBlack mt-0 col-span-3 inline-flex items-center overflow-x-auto font-mono">
            <span v-if="validator.name">
              {{validator.name}}
            </span>
            <span v-else>
              {{ $t('validator.noNameProvided') }}
            </span>
          </dd>
        </div>
        <div class="py-5 grid grid-cols-4 gap-4">
          <dt class="text-sm font-light text-rGrayDarker text-right">
            {{ $t('validator.delegatedStakeLabel') }}
          </dt>
          <dd class="relative font-light text-sm text-rBlack mt-0 col-span-3">
            <big-amount :amount="validator.totalDelegatedStake" :overrideDisplayNumber="displayAmount(validator.totalDelegatedStake)"/>
          </dd>
        </div>
        <div class="py-5 grid grid-cols-4 gap-4">
          <dt class="text-sm font-light text-rGrayDarker text-right">
            {{ $t('validator.stakePercentLabel') }}
          </dt>
          <dd class="font-light text-sm text-rBlack mt-0 col-span-3" v-html="stakePercentageContent">
          </dd>
        </div>
        <div class="py-5 grid grid-cols-4 gap-4">
          <dt class="text-sm font-light text-rGrayDarker text-right">
            {{ $t('validator.ownerDelegationLabel') }}
          </dt>
          <dd class="text-sm text-rGrayDarker mt-0 col-span-3">
            <big-amount :amount="validator.ownerDelegation" :overrideDisplayNumber="displayAmount(validator.ownerDelegation)"/>
          </dd>
        </div>
        <div class="py-5 grid grid-cols-4 gap-4">
          <dt class="text-sm font-light text-rGrayDarker text-right">
            {{ $t('validator.ownerAddressLabel') }}
          </dt>
          <dd class="text-sm text-rGrayDarker mt-0 col-span-3 flex">
           <router-link class="text-rBlue font-mono" :to="`/accounts/${validator.ownerAddress.toString()}`">{{ validator.ownerAddress.toString() }}</router-link>
           <click-to-copy :text="validator.ownerAddress.toString()" class="text-rGrayDark flex-row-reverse justify-end ml-1"/>
          </dd>
        </div>
        <div class="py-5 grid grid-cols-4 gap-4">
          <dt class="text-sm font-light text-rGrayDarker text-right">
            {{ $t('validators.feePercentLabel') }}
          </dt>
          <dd class="text-sm text-rGrayDarker mt-0 col-span-3 flex">
            {{ validator.validatorFee }}%
          </dd>
        </div>
        <div class="py-5 grid grid-cols-4 gap-4">
          <dt class="text-sm font-light text-rGrayDarker text-right">
            {{ $t('validators.recentUptimeLabel') }}
          </dt>
          <dd class="text-sm text-rGrayDarker mt-0 col-span-3 flex">
             {{ validator.uptimePercentage }}%
          </dd>
        </div>
        <div class="py-5 grid grid-cols-4 gap-4">
          <dt class="text-sm font-light text-rGrayDarker text-right">
            {{ $t('validator.acceptsStakeLabel') }}
          </dt>
          <dd class="font-light text-sm text-rBlack mt-0 col-span-3 -mt-1">
            <div v-if="validator.isExternalStakeAccepted && validator.registered" class="flex items-center">
              <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 flex-grow-0  ">
                <circle cx="7" cy="7" r="6.5" transform="rotate(90 7 7)" fill="#00C389" stroke="#00C389"/>
                <path d="M6.00061 10.4128L3.5 7.91205L4.24235 7.16963L5.94181 8.86888L9.94665 4.19995L10.7437 4.88357L6.00061 10.4128Z" fill="white"/>
              </svg>
              <p class="ml-4">{{ $t('validator.greenTooltip') }}</p>
            </div>
            <div v-else-if="validator.registered && !validator.isExternalStakeAccepted" class="flex items-center">
              <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 flex-grow-0">
                <circle cx="7" cy="7" r="7" transform="rotate(90 7 7)" fill="#F9D100"/>
                <path d="M3 7H11" stroke="white" stroke-width="1.5"/>
              </svg>
              <p class="ml-4">{{ $t('validator.yellowTooltip') }}</p>
            </div>
            <div v-else class="flex items-center">
              <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 flex-grow-0">
                <circle cx="7" cy="7" r="6.5" transform="rotate(90 7 7)" fill="#EF4136" stroke="#EF4136"/>
                <rect x="4" y="5" width="1" height="7" transform="rotate(-45 4 5)" fill="white"/>
                <rect x="8.94977" y="4.29285" width="1" height="7" transform="rotate(45 8.94977 4.29285)" fill="white"/>
              </svg>
              <p class="ml-4">{{ $t('validator.redTooltip') }}</p>
            </div>
          </dd>
        </div>
      </dl>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, watch, onUnmounted, ref, Ref } from 'vue'
import { Amount, Validator, ValidatorAddress, ValidatorAddressT, Validators, AmountT } from '@radixdlt/application'
import { ReplaySubject, Subscription } from 'rxjs'
import LoadingIcon from '@/components/LoadingIcon.vue'
import BigNumber from 'bignumber.js'
import BigAmount from '@/components/BigAmount.vue'
import Tooltip from '@/components/Tooltip.vue'
import { useRoute, useRouter } from 'vue-router'
import ClickToCopy from '@/components/ClickToCopy.vue'
import { mergeMap } from 'rxjs/operators'
import useRadix from '@/composables/useRadix'
import { checkValidatorUrlExploitable } from '@/helpers/urlHelpers'

BigNumber.set({
  ROUNDING_MODE: BigNumber.ROUND_FLOOR,
  EXPONENTIAL_AT: [-30, 30]
})

export default defineComponent({
  components: {
    BigAmount,
    ClickToCopy,
    LoadingIcon,
    Tooltip
  },

  props: {
    validatorId: {
      type: String,
      required: true
    }
  },

  setup (props) {
    const route = useRoute()
    const router = useRouter()
    const id = new ReplaySubject<ValidatorAddressT>()
    const validator: Ref<Validator | null> = ref(null)
    const validators: Ref<Array<Validator>> = ref([])
    const totalStaked = ref(Amount.fromUnsafe(0)._unsafeUnwrap()) as Ref<AmountT>
    const isValidatorLoading: Ref<boolean> = ref(true)
    const isValidatorsLoading: Ref<boolean> = ref(true)
    const error: Ref<Error | null> = ref(null)

    const subs = new Subscription()

    const { radix } = useRadix()

    const initialId = ValidatorAddress.fromUnsafe(props.validatorId)
    // if (initialId.isOk()) {
    //   id.next(initialId.value)
    // } else router.push({ path: '/404', query: { term: route.params.validatorId } })

    // watch(() => props.validatorId, (newId: string) => {
    //   const newValidatorId = ValidatorAddress.fromUnsafe(newId)
    //   if (newValidatorId.isOk()) {
    //     id.next(newValidatorId.value)
    //     isValidatorLoading.value = true
    //   } else router.push({ path: '/404', query: { term: route.params.validatorId } })
    // })

    // subs.add(id
    //   .pipe(
    //     mergeMap((id: ValidatorAddressT) => radix.ledger.lookupValidator(id))
    //   )
    //   .subscribe(
    //     (validatorRes: Validator) => {
    //       validator.value = validatorRes
    //       isValidatorLoading.value = false
    //     },
    //     (e: Error) => {
    //       error.value = e
    //     }
    //   ))

    // subs.add(id
    //   .pipe(
    //     mergeMap(() => radix.ledger.validators({ size: 100 })
    //     ))
    //   .subscribe(
    //     (validatorsRes: Validators) => {
    //       validators.value = validatorsRes.validators
    //       isValidatorsLoading.value = false
    //       totalStaked.value = validatorsRes.validators.reduce((a, b) => { return a.add(b.totalDelegatedStake) }, U256(0))
    //     },
    //     (e: Error) => {
    //       error.value = e
    //     }))

    // onUnmounted(() => subs.unsubscribe())

    return { validator, validators, isValidatorsLoading, isValidatorLoading, totalStaked, error }
  },

  computed: {
    validatorName (): string {
      if (this.validator && this.validator.name) return this.validator.name
      return 'No name provided'
    },
    validatorAddress (): string {
      if (this.validator) {
        const address = this.validator.address.toString()
        return `${address.slice(0, 11)}...${address.slice(-11)}`
      }
      return ''
    },
    ownerAddressURL (): string {
      if (this.validator) {
        return `/#/accounts/${this.validator.ownerAddress.toString()}`
      }
      return ''
    },
    stakePercentageContent (): string {
      if (!this.validators || this.validators.length <= 0 || !this.validator) return this.$t('general.loading')
      else {
        // const maybeVal = this.validators.find(v => v.address.toString() === this.validator.address.toString())
        const maybeVal = false
        return maybeVal !== undefined
          ? `${this.stakePercentage}%`
          : 'Not in <a href="https://learn.radixdlt.com/article/how-are-validators-selected-for-the-olympia-mainnet" class="text-rBlue" target="__blank">active top 100 validators</a> by stake'
      }
    },
    stakePercentage ():string {
      if (this.validator) {
        const bigVS = new BigNumber(this.validator.totalDelegatedStake.toString())
        const bigTS = new BigNumber(this.totalStaked.toString())
        return bigVS.dividedBy(bigTS).multipliedBy(100).toFixed(2)
      } else {
        return '0'
      }
    },

    validatedValidatorUrl (): boolean {
      if (!this.validator) {
        return false
      }
      return checkValidatorUrlExploitable(this.validator.infoURL.toString())
    }
  },

  methods: {
    displayAmount (amount: AmountT): string {
      const bigNumber = new BigNumber(amount.toString())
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
