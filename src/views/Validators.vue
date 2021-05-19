<template>
  <div v-if="isLoading" class="flex justify-center my-12">
    <loading-icon class="text-rGrayDark" />
  </div>

  <div v-else class="flex flex-col max-w-4xl mx-auto py-8 px-5">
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

export default defineComponent({
  components: {
    LoadingIcon,
    ValidatorListItem
  },

  setup () {
    const validators: Ref<Validators> = ref({ validators: [], cursor: '' })
    const isLoading: Ref<boolean> = ref(true)
    const subs = new Subscription()
    const radix = Radix
      .create()
      .connect('https://betanet.radixdlt.com/rpc')

    radix.ledger
      .validators({ size: 200 })
      .subscribe((validatorsRes: Validators) => {
        validators.value = validatorsRes
        isLoading.value = false
      })
      .add(subs)

    return { validators, isLoading }
  }
})
</script>
