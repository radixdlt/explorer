import { AccountAddress, AccountAddressT } from '@radixdlt/account'

export const safelyUnwrapAddress = (addressString: string): AccountAddressT | null => {
  const recipientAddressResult = AccountAddress.fromUnsafe(addressString)
  if (recipientAddressResult.isErr()) {
    // console.log(`Invalid address string, error: ${recipientAddressResult.error.message}`)
    return null
  }
  return recipientAddressResult.value
}
