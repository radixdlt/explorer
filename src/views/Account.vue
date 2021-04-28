<template>
  <template v-if="!tokenBalanceIsValid || !transactionHistoryIsValid">
    <h1 class="text-red-400">Error fetching account: {{ $route.params.id }}</h1>
    <pre class="bg-gray-100 p-4 rounded text-xs mt-4">{{ error }}</pre>
  </template>
  <template v-if="tokenBalanceIsValid">
    <div class="max-w-4xl mx-auto px-5">
      <h1 class="my-10 flex justify-between">
        <span class="font-medium truncate">{{ address.value.toString() }}</span>
        <div class="flex text-rGrayDark text-xs items-center">
          <click-to-copy :text="address.value.toString()">
            <span>{{ $t('wallet.copyAddress') }}</span>
          </click-to-copy>
        </div>
      </h1>
      <div class="border border-rGray rounded-md flex flex-row mb-7 overflow-x-scroll">
        <img src="@/assets/token.svg" alt="token symbol" class="p-3 border-r border-rGray" />
        <div class="flex flex-col my-3 px-5 border-r border-rGray flex-1">
          <span class="text-sm text-rGrayDark font-light">{{ $t('wallet.totalTokens') }}</span>
          <div class="flex flex-row items-end">
            <big-amount :amount="totalXRD" class="text-4xl font-thin mr-4 text-rGreen" />
            <token-symbol>XRD</token-symbol>
          </div>
        </div>
        <div class="flex flex-col my-3 px-5 border-r border-rGray flex-1">
          <span class="text-sm text-rGrayDark font-light">{{ $t('wallet.availableTokens') }}</span>
          <div class="flex flex-row items-end">
            <big-amount :amount="availableXRD" class="text-4xl font-thin mr-4 text-rBlack" />
            <token-symbol>XRD</token-symbol>
          </div>
        </div>
        <div class="flex flex-col my-3 px-5 flex-1">
          <span class="text-sm text-rGrayDark font-light">{{ $t('wallet.stakedTokens') }}</span>
          <div class="flex flex-row items-end">
            <big-amount :amount="totalStaked" class="text-4xl font-thin mr-4 text-rBlack" />
            <token-symbol>XRD</token-symbol>
          </div>
        </div>
      </div>
    </div>
  </template>

  <div class="max-w-4xl mx-auto mb-9 px-5">
    <div class="flex flex-row -mx-5">
      <div class="border border-rGray rounded-md p-5 mx-5 flex-1 overflow-x-scroll" v-if="tokenBalanceIsValid">
        <h3 class="font-medium text-rBlack mb-6">{{ $t('wallet.additionalBalances') }}</h3>
        <template v-if="tokenBalanceIsValid">
          <div v-for="(bal, i) in otherBalances" :key="i" class="mb-5 flex flex-row items-center">
            <big-amount :amount="bal.amount" class="text-4xl font-thin text- mr-4 text-rBlack" />
            <token-symbol>{{ bal.tokenIdentifier.name }}</token-symbol>
          </div>
        </template>
      </div>
    </div>
  </div>
  <template v-if="transactionHistoryIsValid">
    <div class="max-w-4xl mx-auto px-5 mb-10">
      <h1 class="mb-8">{{ $t('wallet.recentTransactions')}}</h1>
      <paginated-transactions :transactions="transactionHistory.transactions" />
    </div>
  </template>
</template>

<script lang="ts">
import { defineComponent, Ref } from 'vue'
import { ref } from '@nopr3d/vue-next-rx'
import { Radix, TokenBalance, Token, TokenAmount, TokenBalances, SimpleTokenBalances, SimpleTokenBalance } from '@radixdlt/application'
import { Subscription } from 'rxjs'
import { useRoute } from 'vue-router'
import { AccountAddress } from '@radixdlt/account'
import { Amount, AmountT } from '@radixdlt/primitives'
import PaginatedTransactions from '@/components/PaginatedTransactions.vue'
import BigAmount from '@/components/BigAmount.vue'
import ClickToCopy from '@/components/ClickToCopy.vue'
import TokenSymbol from '@/components/TokenSymbol.vue'
// import { sumAmounts } from '@/helpers/arithmetic'

export default defineComponent({
  components: {
    BigAmount,
    ClickToCopy,
    PaginatedTransactions,
    TokenSymbol
  },

  setup () {
    const tokenBalances: Ref<Array<SimpleTokenBalance>> = ref({ tokenBalances: [] })
    const transactionHistory = ref({ transactions: [] })
    const error = ref(null) as Ref<Error | null>
    const tokenBalanceIsValid = ref(false) as Ref<boolean>
    const transactionHistoryIsValid = ref(false) as Ref<boolean>
    const route = useRoute()
    const nativeToken = ref(null)

    const radix = Radix
      .create()
      .connect('https://betanet.radixdlt.com/rpc')

    const subs = new Subscription()

    const address = AccountAddress.fromUnsafe(route.params.id.toString())
    if (address.isOk()) {
      radix.ledger.tokenBalancesForAddress(address.value)
        .subscribe(
          (tokenBalancesRes: SimpleTokenBalances) => {
            tokenBalances.value = tokenBalancesRes.tokenBalances
            tokenBalanceIsValid.value = true
            console.log('tb', tokenBalancesRes)
          },
          (e: Error) => console.warn(e)
        )
        .add(subs)

      radix.ledger.transactionHistory({
        address: address.value,
        size: 50
      })
        .subscribe(
          (transactionHistoryRes) => {
            transactionHistory.value = transactionHistoryRes
            console.log('received', transactionHistoryRes)
            transactionHistoryIsValid.value = true
          },
          (e: Error) => console.warn(e)
        )
        .add(subs)
    } else {
      error.value = address.error
    }

    radix.ledger.nativeToken().subscribe((nativeTokenRes: Token) => { console.log(nativeTokenRes); nativeToken.value = nativeTokenRes }).add(subs)

    return { address, tokenBalances, transactionHistory, tokenBalanceIsValid, transactionHistoryIsValid, error, nativeToken }
  },

  computed: {
    totalXRD (): AmountT {
      if (!this.nativeToken) return Amount.fromUnsafe(0)._unsafeUnwrap()
      const xrdTokenBalance = this.tokenBalances.find((balance: SimpleTokenBalance) => {
        return balance.tokenIdentifier.equals(this.nativeToken?.rri)
      })
      if (!xrdTokenBalance) return Amount.fromUnsafe(0)._unsafeUnwrap()
      const xrdAmount = Amount.fromUnsafe(xrdTokenBalance.amount)
      return xrdAmount.isErr() ? Amount.fromUnsafe(0)._unsafeUnwrap() : xrdAmount.value
    },
    totalStaked (): AmountT {
      return Amount.fromUnsafe(0)._unsafeUnwrap()
      // return sumAmounts(this.activeStakes.flatMap((item: StakePosition) => item.amount)) || Amount.fromUnsafe(0)._unsafeUnwrap()
    },
    availableXRD (): AmountT {
      // TODO: remove this when staking is implemented
      return this.totalXRD

      // if (!this.totalStaked) return this.totalXRD
      // if (!this.totalXRD) return Amount.fromUnsafe(0)._unsafeUnwrap()
      // else {
      //   const totalXRD: AmountT = this.totalXRD
      //   const totalStaked: AmountT = this.totalStaked
      //   return subtract(totalXRD, totalStaked)
      //   // if (res.isOk()) return res.value
      //   // else return Amount.fromUnsafe(0)._unsafeUnwrap()
      // }
    },
    otherBalances (): SimpleTokenBalance[] {
      return this.tokenBalances
        ? this.tokenBalances.filter((balance: SimpleTokenBalance) => !balance.tokenIdentifier.equals(this.nativeToken?.rri))
        : []
    }
  }
})
</script>
