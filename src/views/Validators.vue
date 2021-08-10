<template>
  <div v-if="isLoading" class="flex justify-center my-12">
    <loading-icon class="text-rGrayDark" />
  </div>

  <div v-else class="flex flex-col max-w-5xl mx-auto py-8 px-5">
    <div v-if="showTestnetWarning" class="text-lg font-bold bg-rBlue text-white text-center mb-12 border border-rBlue rounded-md p-2 py-4 w-full">
       This is a betanet explorer only. Staking currently is only for test purposes and the amounts have no meaning.
    </div>
    <div class="-my-2 sm:-mx-6 lg:-mx-8">
      <div class="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
        <div class="sm:rounded-lg border-b border-solid border-rGrayLight">
          <div class="min-w-full divide-y divide-rGrayLight">
            <div class="bg-rBlue flex items-center">
              <div class="px-4 py-3 text-xs font-medium text-center text-white w-3/12">
                <Tooltip textKey="validators.validatorTooltip" class="cursor-default">
                  {{ $t('validators.validatorLabel') }}
                </Tooltip>
              </div>
              <div class="px-4 py-3 text-xs font-medium text-white text-center w-3/12">
                <Tooltip textKey="validators.stakeTooltip" class="cursor-default">
                  {{ $t('validators.stakeLabel') }}
                </Tooltip>
              </div>
              <div class="py-3 text-xs font-medium text-white text-center w-1/12">
                <Tooltip textKey="validators.adsTooltip" class="cursor-default">
                  {{ $t('validators.adsLabel') }}
                </Tooltip>
              </div>
              <div class="px-4 py-3 text-xs font-medium text-white text-center w-1/12">
                <Tooltip textKey="validators.ownerStakeTooltip" class="cursor-default">
                  {{ $t('validators.ownerStakeLabel') }}
                </Tooltip>
              </div>
              <div class="px-4 py-3 text-xs font-medium text-white text-center w-1/12">
                <Tooltip textKey="validators.feePercentTooltip" class="cursor-default">
                  {{ $t('validators.feePercentLabel') }}
                </Tooltip>
              </div>
              <div class="px-4 py-3 text-xs font-medium text-white text-center w-1/12">
                <Tooltip textKey="validators.recentUptimeTooltip" class="cursor-default">
                  {{ $t('validators.recentUptimeLabel') }}
                </Tooltip>
              </div>
              <div class="px-4 py-3 text-xs font-medium text-white text-center w-3/12">
                <Tooltip textKey="validators.addressTooltip" class="cursor-default">
                  {{ $t('validators.addressLabel') }}
                </Tooltip>
              </div>
              <div class="py-3 text-xs font-medium text-white text-center w-1/12">
                <Tooltip textKey="validators.websiteTooltip" class="cursor-default">
                  {{ $t('validators.websiteLabel') }}
                </Tooltip>
              </div>
            </div>
            <validator-list-item
              v-for="(validator, i) in topValidators"
              :key="i"
              :validator="validator"
              :percentStaked="stakePercentageLabel(validator.totalDelegatedStake)"
              class="bg-white divide-y divide-gray-200 opacity-30"
            />
            <div v-if="topValidators.length > 0" class="h-18 flex items-stretch justify-center">
              <div class="w-5/24 bg-rGreenMuted border-b-4 border-solid border-rGreen font-bold text-white flex items-center justify-center">
                <IconArrow class="transform rotate-180" />
                <span class="px-2">Stake</span>
                <IconArrow class="transform rotate-180" />
              </div>
              <div class='w-2/3 py-4 bg-rBlack text-white text-center h-18 divide-y text-sm'>
                The above validators already have a high amount of stake.<span class="font-bold"> It is strongly recommended to stake to validators below this line.</span> Click <a href="https://learn.radixdlt.com/article/how-should-i-choose-validators-to-stake-to" class="border-none underline"> here</a> for more information on responsible staking.
              </div>
              <div class="w-5/24 bg-rRedMuted border-b-4 border-solid border-rRed font-bold text-white flex items-center justify-center">
                <IconArrow />
                <span class="px-2">Do Not Stake</span>
                <IconArrow />
              </div>
            </div>

            <validator-list-item
              v-for="(validator, i) in middleValidators"
              :key="i"
              :validator="validator"
              :percentStaked="stakePercentageLabel(validator.totalDelegatedStake)"
              class="bg-white divide-y divide-gray-200"
            />

            <div class="bg-rOffwhite text-rGrayDark text-center h-12 divide-y divide-gray-200 flex items-center justify-center border-l border-r border-solid border-rGrayLightest">
              Above are the active validators as of the next epoch.
            </div>
            <validator-list-item
              v-for="(validator, i) in bottomValidators"
              :key="i"
              :validator="validator"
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
import { Radix, Validators, Validator, Network } from '@radixdlt/application'
import { ref, Ref } from '@nopr3d/vue-next-rx'
import { Subscription } from 'rxjs'
import LoadingIcon from '@/components/LoadingIcon.vue'
import ValidatorListItem from '@/components/ValidatorListItem.vue'
import { UInt256, U256 } from '@radixdlt/uint256'
import BigNumber from 'bignumber.js'
import Tooltip from '@/components/Tooltip.vue'
import IconArrow from '@/components/IconArrow.vue'

BigNumber.set({
  ROUNDING_MODE: BigNumber.ROUND_FLOOR,
  EXPONENTIAL_AT: [-30, 30]
})

export default defineComponent({
  components: {
    IconArrow,
    LoadingIcon,
    ValidatorListItem,
    Tooltip
  },

  setup () {
    const validators: Ref<Validators> = ref({ validators: [], cursor: '' })
    const topValidators: Ref<Array<Validator>> = ref([])
    const middleValidators: Ref<Array<Validator>> = ref([])
    const bottomValidators: Ref<Array<Validator>> = ref([])
    const isLoading: Ref<boolean> = ref(true)
    const totalStaked = ref(0) as Ref<UInt256>
    const showTestnetWarning = process.env.VUE_APP_SHOW_TESTNET_WARNINGS === 'true'
    const subs = new Subscription()
    const radix = Radix
      .create({
        network: Network.STOKENET
      })
      .connect(process.env.VUE_APP_API || 'https://stokenet.radixdlt.com')

    const stakePercentage = (validaterStake: UInt256, totalStaked: UInt256):number => {
      const bigVS = new BigNumber(validaterStake.toString())
      const bigTS = new BigNumber(totalStaked.toString())
      return bigVS.dividedBy(bigTS).multipliedBy(100).toNumber()
    }

    radix.ledger
      .validators({ size: 200 })
      .subscribe((validatorsRes: Validators) => {
        validators.value = validatorsRes
        isLoading.value = false
        totalStaked.value = validatorsRes.validators.slice(0, 100).reduce((a, b) => { return a.add(b.totalDelegatedStake) }, U256(0))

        topValidators.value = validatorsRes.validators.filter(v => stakePercentage(v.totalDelegatedStake, totalStaked.value) >= 5)
        middleValidators.value = validatorsRes.validators.slice(topValidators.value.length, 100)
        bottomValidators.value = validatorsRes.validators.slice(100)
      })
      .add(subs)

    return { validators, isLoading, totalStaked, topValidators, middleValidators, bottomValidators, showTestnetWarning }
  },

  methods: {
    stakePercentageLabel (validaterStake: UInt256):string {
      const bigVS = new BigNumber(validaterStake.toString())
      const bigTS = new BigNumber(this.totalStaked.toString())
      return bigVS.dividedBy(bigTS).multipliedBy(100).toFixed(2)
    }
  }
})
</script>
