<template>
  <div>
    <form
      class="mt-1 relative rounded-md"
      @submit.prevent="handleSubmit"
    >
      <div class="absolute inset-y-0 right-0 flex items-center pointer-events-none">
        <img src="../assets/search.svg" class="mr-2 lg:mr-4 h-6 lg:h-auto">
      </div>
      <input
        type="text"
        name="price"
        id="price"
        class="focus:ring-rGrayMed focus:border-rGrayMed block text-xs lg:text-base w-full pl-2 pr-12 py-2 lg:pl-4 lg:py-4 border-rGray rounded-md font-thin"
        placeholder="Search by Address, Transaction ID, or Validator ID"
        v-model="term"
      >
    </form>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { safelyUnwrapAddress, safelyUnwrapValidator } from '@/helpers/validateRadixTypes'
import { TransactionIdentifier } from '@radixdlt/application'

export default defineComponent({
  data () {
    return {
      term: ''
    }
  },

  methods: {
    handleSubmit () {
      if (safelyUnwrapAddress(this.term)) {
        this.$router.push({ path: `/accounts/${this.term}` })
        return
      } else if (safelyUnwrapValidator(this.term)) {
        this.$router.push({ path: `/validators/${this.term}` })
        return
      }
      try {
        const identifier = TransactionIdentifier.create(this.term)
        if (identifier.isOk()) {
          this.$router.push({ path: `/transactions/${this.term}` })
          return
        }
      } catch {
        // Error thrown while creating transaction identifier
      }
      this.$router.push({ path: '/404', query: { term: this.term } })
    }
  }
})
</script>
