import { ref, Ref } from 'vue'
import { Amount, AmountT, Network, Validator, Validators } from '@radixdlt/application'
import { RadixInterface } from './useRadix'
import { firstValueFrom } from 'rxjs'
import BigNumber from 'bignumber.js'

const zero = Amount.fromUnsafe(0)._unsafeUnwrap()

const isLoadingValidators: Ref<boolean> = ref(true)
const totalStaked = ref(Amount.fromUnsafe(0)._unsafeUnwrap()) as Ref<AmountT>

const validators: Ref<Validators> = ref({ validators: [] })
const fivePercentStakeValidators: Ref<Array<Validator>> = ref([])
const threePercentStakeValidators: Ref<Array<Validator>> = ref([])
const middleValidators: Ref<Array<Validator>> = ref([])
const bottomValidators: Ref<Array<Validator>> = ref([])

const stakePercentage = (validaterStake: AmountT, totalStaked: AmountT):number => {
  const bigVS = new BigNumber(validaterStake.toString())
  const bigTS = new BigNumber(totalStaked.toString())
  return bigVS.dividedBy(bigTS).multipliedBy(100).toNumber()
}

export default function useValidators (radix: RadixInterface, network: Network) {
  const fetchValidators = async () => {
    if (validators.value.validators.length > 0) {
      return
    }

    const validatorsRes = await firstValueFrom(radix.ledger.validators(network)) as Validators
    validators.value = validatorsRes
    totalStaked.value = validatorsRes.validators.slice(0, 100).reduce((a, b) => { return a.add(b.totalDelegatedStake) }, zero)
    isLoadingValidators.value = false

    fivePercentStakeValidators.value = validatorsRes.validators.filter(v => stakePercentage(v.totalDelegatedStake, totalStaked.value) >= 5)

    threePercentStakeValidators.value = validatorsRes.validators.filter(v =>
      stakePercentage(v.totalDelegatedStake, totalStaked.value) < 5 &&
      stakePercentage(v.totalDelegatedStake, totalStaked.value) >= 3)
    middleValidators.value = validatorsRes.validators.slice(fivePercentStakeValidators.value.length + threePercentStakeValidators.value.length, 100)
    bottomValidators.value = validatorsRes.validators.slice(100)
  }

  return {
    validators,
    isLoadingValidators,
    totalStaked,
    fivePercentStakeValidators,
    threePercentStakeValidators,
    middleValidators,
    bottomValidators,

    fetchValidators
  }
}
