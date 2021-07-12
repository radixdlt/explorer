<template>
  <dl class="border border-rGray rounded-md bg-white mb-5">
    <div class="grid grid-cols-4 gap-4">
      <dt class="py-5 text-sm font-light text-rGrayDarkerer text-right">
        {{ $t('transaction.typeLabel') }}
      </dt>
      <dd class="py-5 font-light text-sm text-rBlack mt-0 col-span-3 inline-flex items-center">
        {{ action.type  }}
      </dd>
    </div>
  </dl>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { ExecutedOtherAction } from '@radixdlt/application'

const ActionExpandedListItemUnstakeTokens = defineComponent({
  props: {
    action: {
      type: Object as PropType<ExecutedOtherAction>,
      required: true
    }
  }
})

export default ActionExpandedListItemUnstakeTokens
</script>
