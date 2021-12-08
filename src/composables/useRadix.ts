import { ref, computed, ComputedRef } from 'vue'
import { HRP, Network, Radix } from '@radixdlt/application'

export type ChosenNetworkT = {
  network: Network
  networkURL: string
  preamble: string
}

export const network = (networkName: Network): ChosenNetworkT => {
  let response: ChosenNetworkT
  if (networkName === 'stokenet') {
    response = {
      network: Network.STOKENET,
      networkURL: 'https://stokenet.radixdlt.com',
      preamble: HRP.stokenet.account
    }
  } else if (networkName === 'mainnet') {
    response = {
      network: Network.MAINNET,
      networkURL: 'https://mainnet.radixdlt.com',
      preamble: HRP.mainnet.account
    }
  } else {
    throw new Error(`Invalid Network Name ${networkName} Provided`)
  }
  return response
}

let radix: ReturnType<typeof Radix.create> = Radix.create()

const connected = ref(false)
const net = process.env.VUE_APP_NETWORK

if (!net || !Object.values<string>(Network).includes(net)) {
  throw new Error('You must set a valid VUE_APP_NETWORK')
}

const activeNetwork = ref(network(net as Network).network)

interface useRadixInterface {
  connected: ComputedRef<boolean>;
  radix: ReturnType<typeof Radix.create>;
  network: ComputedRef<Network>;
  establishConnection: () => Promise<void>
}

export default function useRadix (): useRadixInterface {
  return {
    connected: computed(() => connected.value),
    radix,
    network: computed(() => activeNetwork.value),

    async establishConnection (): Promise<void> {
      const selectedNetwork: ChosenNetworkT = network(activeNetwork.value)
      activeNetwork.value = selectedNetwork.network
      if (!radix) {
        radix = Radix.create()
      }
      const result = await radix.connect(selectedNetwork.networkURL)
      connected.value = true
    }
  }
}
