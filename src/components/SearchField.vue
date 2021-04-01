<template>
  <div>
    <form
      class="mt-1 relative rounded-md shadow-sm"
      @submit.prevent="handleSubmit"
    >
      <input
        type="text"
        name="price"
        id="price"
        class="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
        placeholder="Search by address or transaction ID"
        v-model="term"
      >
      <div class="absolute inset-y-0 right-0 flex items-center">
        <label for="searchType" class="sr-only">Search Type</label>
        <select
          id="searchType"
          name="searchType"
          class="focus:ring-indigo-500 focus:border-indigo-500 h-full py-0 pl-2 pr-7 border-transparent bg-transparent text-gray-500 sm:text-xs rounded-md"
          v-model="type"
        >
          <option selected value="address">address</option>
          <option value="txn-id">txn ID</option>
        </select>
      </div>
    </form>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  data () {
    return {
      term: '',
      type: 'address'
    }
  },

  methods: {
    handleSubmit () {
      if (this.type === 'txn-id') {
        this.$router.push({ path: `/transactions/${this.term}` })
      } else if (this.type === 'address') {
        this.$router.push({ path: `/accounts/${this.term}` })
      }
    }
  }
})
</script>
