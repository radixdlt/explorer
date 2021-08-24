<template>
  <div class="w-full h-24 relative">
    <img
      src="../assets/lines.svg"
      class="object-cover max-w-full w-full h-24"
    />
    <div class="absolute top-4 left-0 right-0 md:inset-0 flex items-center px-5 justify-between">
      <router-link to="/" class="flex-grow-none w-32 flex flex-row items-end">
        <img alt="Radix logo" src="../assets/logo.svg" class="h-8" />
        <img v-if="isStokenet" alt="Stokenet logo" src="../assets/stokenet.svg"
        class="ml-2" />
      </router-link>

      <router-link to="/validators" class="flex items-center text-white hover:text-rGreen transition-colors">
        <img alt="validators" src="../assets/validators.svg" class="h-5 mr-3" />
        {{ $t('navigation.validators') }}
      </router-link>
    </div>
  </div>
  <div class="bg-rGrayLight py-5">
    <div class="max-w-4xl mx-auto px-5">
      <SearchField />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import SearchField from '@/components/SearchField.vue'
import useRadix from '@/composables/useRadix'
import { Network } from '@radixdlt/application'

export default defineComponent({
  name: 'NavBar',
  components: {
    SearchField
  },
  setup () {
    const { network } = useRadix()
    const value = network.value

    const isStokenet = value === Network.STOKENET
    return { isStokenet }
  }
})
</script>
