<template>
  <div class="max-w-4xl mx-auto w-full p-5">
    <h1 class="mt-8">{{ $t('wallet.recentTransactions')}}</h1>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import useRadix from '@/composables/useRadix'
import ClickToCopy from '@/components/ClickToCopy.vue'

export default defineComponent({
  components: {
  },

  props: {
    accountId: {
      type: String,
      required: true
    }
  },

  setup () {
    const { radix } = useRadix()
  }
})
</script>
