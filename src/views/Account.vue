<template>
  <template v-if="accountError">
    {{ $t('error.default') }}
  </template>
  <template v-else-if="loading">
    <div class="flex justify-center py-10">
      <loading-icon class="text-rGrayDark" />
    </div>
  </template>
  <template v-else>
    <div class="max-w-4xl mx-auto px-5 py-6">
      <h1 class="my-5 flex justify-between">
        <div>
          <span class="text-rGrayDark pr-2">{{ $t('wallet.headerAddresLabel') }}:</span>
          <span class="text-rGrayDarkest font-medium truncate font-mono">{{ address.toString() }}</span>
        </div>
        <div class="flex text-rGrayDark text-xs items-center">
          <click-to-copy :text="address.toString()">
            <span>{{ $t('wallet.copyAddress') }}</span>
          </click-to-copy>
        </div>
      </h1>
      <div class="border border-rGray rounded-md flex flex-row mb-7 overflow-x-auto">
        <img src="@/assets/token.svg" alt="token symbol" class="p-3 border-r border-rGray" />
        <div class="flex flex-col my-3 px-5 border-r border-rGray flex-1">
          <span class="text-sm text-rGrayDark font-light">{{ $t('wallet.totalTokens') }}</span>
          <div class="flex flex-row items-end">
            <big-amount :amount="availablePlusStakedXRD" class="text-4xl font-thin mr-4 text-rGreen" />
            <token-symbol>XRD</token-symbol>
          </div>
        </div>
        <div class="flex flex-col my-3 px-5 border-r border-rGray flex-1">
          <span class="text-sm text-rGrayDark font-light">{{ $t('wallet.availableTokens') }}</span>
          <div class="flex flex-row items-end">
            <big-amount :amount="totalXRD" class="text-4xl font-thin mr-4 text-rBlack" />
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

    <div class="max-w-4xl mx-auto mb-9 px-5">
      <div class="flex flex-row -mx-5">
        <div class="border border-rGray rounded-md p-5 mx-5 flex-1 overflow-x-auto" v-if="tokenBalanceIsValid">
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
    <template v-if="transactionHistoryIsValid && !transactionError">
      <div class="max-w-4xl mx-auto px-5 mb-10">
        <h1 class="mb-8">{{ $t('wallet.recentTransactions')}}</h1>
        <paginated-transactions
          :transactions="transactionHistory.transactions"
          :activeAddress="address"
          :canGoBack="cursorStack.length > 0"
          :canGoNext="canGoNext"
          @next="handleNextPage"
          @previous="handlePreviousPage"
        />
      </div>
    </template>
    <template v-else>
      <div class="max-w-4xl mx-auto px-5 mb-10">
        <h1 class="mb-8">{{ $t('wallet.transactionsError')}}</h1>
      </div>
    </template>
  </template>
</template>

<script lang="ts">
import { defineComponent, Ref, watch, onUnmounted } from 'vue'
import { ref } from '@nopr3d/vue-next-rx'
import { Token, SimpleTokenBalances, SimpleTokenBalance, StakePosition, TransactionHistoryOfKnownAddressRequestInput } from '@radixdlt/application'
import { combineLatest, Observable, ReplaySubject, Subject, Subscription } from 'rxjs'
import { useRoute, useRouter } from 'vue-router'
import { AccountAddress, AccountAddressT } from '@radixdlt/account'
import { Amount, AmountT } from '@radixdlt/primitives'
import PaginatedTransactions from '@/components/PaginatedTransactions.vue'
import BigAmount from '@/components/BigAmount.vue'
import ClickToCopy from '@/components/ClickToCopy.vue'
import TokenSymbol from '@/components/TokenSymbol.vue'
import { mergeMap } from 'rxjs/operators'
import LoadingIcon from '@/components/LoadingIcon.vue'
import { add, sumAmounts } from '@/helpers/arithmetic'
import useRadix from '@/composables/useRadix'
type Observed<O> = O extends Observable<infer T> ? T : never

const PAGE_SIZE = 50

export default defineComponent({
  components: {
    BigAmount,
    ClickToCopy,
    LoadingIcon,
    PaginatedTransactions,
    TokenSymbol
  },

  props: {
    accountId: {
      type: String,
      required: true
    }
  },

  setup (props) {
    const { radix } = useRadix()

    type StakePositions = Observed<ReturnType<typeof radix.ledger.stakesForAddress>>
    type UnstakePositions = Observed<ReturnType<typeof radix.ledger.unstakesForAddress>>
    type TokenBalances = Observed<ReturnType<typeof radix.ledger.tokenBalancesForAddress>>

    const tokenBalances: Ref<TokenBalances> = ref({ tokenBalances: [] })

    const transactionHistory = ref({ transactions: [] })
    const activeStakes: Ref<StakePositions> = ref([])

    const activeUnstakes: Ref<UnstakePositions> = ref([])
    const tokenBalanceIsValid = ref(false) as Ref<boolean>
    const transactionHistoryIsValid = ref(false) as Ref<boolean>
    const address: Ref<AccountAddressT | null> = ref(null)
    const route = useRoute()
    const router = useRouter()
    const nativeToken = ref(null)
    const accountError: Ref<Error | null> = ref(null)
    const transactionError: Ref<Error | null> = ref(null)
    const canGoNext: Ref<boolean> = ref(false)
    const cursorStack = ref([])
    const historyPagination = new Subject<TransactionHistoryOfKnownAddressRequestInput>()

    const subs = new Subscription()
    const account = new ReplaySubject<AccountAddressT>()

    // Unwrap address, update observable, and fire off subscriptions that are listening for a new accountId
    const initialAddress = AccountAddress.fromUnsafe(props.accountId)
    if (initialAddress.isOk()) {
      account.next(initialAddress.value)
      address.value = initialAddress.value
    } else router.push({ path: '/404', query: { term: route.params.id } })

    // Update account and address values if the url params change
    watch(() => props.accountId, (id) => {
      const newAddress = AccountAddress.fromUnsafe(id.toString())
      if (newAddress.isOk()) {
        account.next(newAddress.value)
        address.value = newAddress.value
        tokenBalanceIsValid.value = false
        transactionHistoryIsValid.value = false
      } else router.push({ path: '/404', query: { term: route.params.id } })
    })

    // Get active stakes for account
    subs.add(account
      .pipe(mergeMap((account: AccountAddressT) =>
        radix.ledger.stakesForAddress(account)
      ))
      .subscribe(
        (stakeRes: StakePositions) => {
          activeStakes.value = stakeRes
        },
        (e: Error) => {
          accountError.value = e
        }
      ))

    // Get active unstakes for account
    subs.add(account
      .pipe(mergeMap((account: AccountAddressT) =>
        radix.ledger.unstakesForAddress(account)
      ))
      .subscribe(
        (unstakeRes: UnstakePositions) => {
          activeUnstakes.value = unstakeRes
        },
        (e: Error) => {
          accountError.value = e
        }
      ))

    // Get token balances for account
    subs.add(account
      .pipe(mergeMap((account: AccountAddressT) =>
        radix.ledger.tokenBalancesForAddress(account)
      ))
      .subscribe(
        (tokenBalancesRes: TokenBalances) => {
          tokenBalances.value = tokenBalancesRes
          tokenBalanceIsValid.value = true
        },
        (e: Error) => {
          accountError.value = e
        }
      ))

    // Fetch history when user navigates to next page and every 5 seconds
    const fetchTXHistoryTrigger = combineLatest<[TransactionHistoryOfKnownAddressRequestInput, AccountAddressT]>([
      historyPagination.asObservable(),
      account
    ])

    // Get transaction history for account
    subs.add(fetchTXHistoryTrigger
      .pipe(
        mergeMap(([params, account]: [TransactionHistoryOfKnownAddressRequestInput, AccountAddressT]) => {
          return radix.ledger.transactionHistory({
            ...params,
            address: account
          })
        })
      )
      .subscribe(
        (transactionHistoryRes: ) => {
          transactionHistory.value = transactionHistoryRes
          transactionHistoryIsValid.value = true
          if (transactionHistoryRes.cursor && transactionHistoryRes.transactions.length === PAGE_SIZE) {
            canGoNext.value = true
          } else {
            canGoNext.value = false
          }
        },
        (e: Error) => {
          transactionError.value = e
          transactionHistoryIsValid.value = true
        }
      ))

    const handleNextPage = () => {
      transactionHistoryIsValid.value = false
      cursorStack.value.push(transactionHistory.value.cursor)
      historyPagination.next({
        size: PAGE_SIZE,
        cursor: cursorStack.value[cursorStack.value.length - 1]
      })
    }

    const handlePreviousPage = () => {
      transactionHistoryIsValid.value = false
      cursorStack.value.pop()
      historyPagination.next({
        size: PAGE_SIZE,
        cursor: cursorStack.value.length > 0 ? cursorStack.value[cursorStack.value.length - 1] : ''
      })
    }

    subs.add(radix.ledger.nativeToken().subscribe((nativeTokenRes: Token) => { nativeToken.value = nativeTokenRes }))

    historyPagination.next({ size: PAGE_SIZE })

    onUnmounted(() => subs.unsubscribe())

    return {
      address,
      activeStakes,
      activeUnstakes,
      tokenBalances,
      transactionHistory,
      canGoNext,
      tokenBalanceIsValid,
      transactionHistoryIsValid,
      nativeToken,
      transactionError,
      accountError,
      handleNextPage,
      handlePreviousPage,
      cursorStack
    }
  },

  computed: {
    loading (): boolean {
      return (!this.tokenBalanceIsValid || !this.transactionHistoryIsValid) && !!this.address
    },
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
      const totalStakedAndUnstaked = sumAmounts(this.activeStakes.flatMap((item: StakePosition) => item.amount)) || Amount.fromUnsafe(0)._unsafeUnwrap()
      const totalUnstaked = sumAmounts(this.activeUnstakes.flatMap((item: StakePosition) => item.amount)) || Amount.fromUnsafe(0)._unsafeUnwrap()
      return sumAmounts([totalStakedAndUnstaked, totalUnstaked]) || Amount.fromUnsafe(0)._unsafeUnwrap()
    },
    availablePlusStakedXRD (): AmountT {
      if (!this.totalStaked) return this.totalXRD
      if (!this.totalXRD) return Amount.fromUnsafe(0)._unsafeUnwrap()
      else {
        const totalXRD: AmountT = this.totalXRD
        const totalStaked: AmountT = this.totalStaked
        return add(totalXRD, totalStaked)
      }
    },
    otherBalances (): SimpleTokenBalance[] {
      return this.tokenBalances
        ? this.tokenBalances.filter((balance: SimpleTokenBalance) => !balance.tokenIdentifier.equals(this.nativeToken?.rri))
        : []
    }
  }
})
</script>
