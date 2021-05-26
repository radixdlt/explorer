<template>
  <div v-if="isLoading" class="flex justify-center my-12">
    <loading-icon class="text-rGrayDark" />
  </div>

  <div v-else class="flex flex-col max-w-5xl mx-auto py-8 px-5">
    <div class="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
      <div class="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
        <div class="overflow-hidden sm:rounded-lg border-b border-solid border-rGrayLight">
          <div class="min-w-full divide-y divide-rGrayLight">
            <div class="bg-rBlue flex items-center">
              <div class="px-4 py-3 text-left text-xs font-medium text-white w-1/6">
                {{ $t('validators.validatorLabel') }}
              </div>
              <div class="px-4 py-3 text-xs font-medium text-white text-center w-3/12">
                {{ $t('validators.stakeLabel') }}
              </div>
              <div class="px-4 py-3 text-xs font-medium text-white text-center w-1/6">
                {{ $t('validators.ownerStakeLabel') }}
              </div>
              <div class="px-4 py-3 text-xs font-medium text-white text-center w-5/12">
                {{ $t('validators.addressLabel') }}
              </div>
            </div>
            <validator-list-item
              v-for="(validator, i) in validators.validators"
              :key="i"
              :validator="validator"
              :percentStaked="stakePercentage(validator.totalDelegatedStake)"
              class="bg-white divide-y divide-gray-200"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { Radix, Validators } from '@radixdlt/application'
import { ref, Ref } from '@nopr3d/vue-next-rx'
import { Subscription } from 'rxjs'
import LoadingIcon from '@/components/LoadingIcon.vue'
import ValidatorListItem from '@/components/ValidatorListItem.vue'
import { UInt256, U256 } from '@radixdlt/uint256'
import BigNumber from 'bignumber.js'

BigNumber.set({
  ROUNDING_MODE: BigNumber.ROUND_FLOOR,
  EXPONENTIAL_AT: [-30, 30]
})

export default defineComponent({
  components: {
    LoadingIcon,
    ValidatorListItem
  },

  setup () {
    const validators: Ref<Validators> = ref({ validators: [], cursor: '' })
    const isLoading: Ref<boolean> = ref(true)
    const totalStaked = ref(0) as Ref<UInt256>
    const subs = new Subscription()
    const radix = Radix
      .create()
      .connect('https://betanet.radixdlt.com/rpc')

    radix.ledger
      .validators({ size: 200 })
      .subscribe((validatorsRes: Validators) => {
        validators.value = validatorsRes
        isLoading.value = false
        totalStaked.value = validatorsRes.validators.reduce((a, b) => { return a.add(b.totalDelegatedStake) }, U256(0))
      })
      .add(subs)

    return { validators, isLoading, totalStaked }
  },

  methods: {
    stakePercentage (validaterStake: UInt256):string {
      const bigVS = new BigNumber(validaterStake.toString())
      const bigTS = new BigNumber(this.totalStaked.toString())
      return bigVS.dividedBy(bigTS).multipliedBy(100).toFixed(2)
    }
  }
})
</script>
