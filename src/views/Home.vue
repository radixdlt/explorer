<template>
  <div>
    <SearchField msg="Welcome to Your Vue.js App"/>

    <p class="text-sm mt-12">
      Try this account: 9S8khLHZa6FsyGo634xQo9QwLgSHGpXHHW764D5mPYBcrnfZV6RT
    </p>
    <p class="text-sm">
      Try this transaction: deadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeef
    </p>
  </div>
</template>

<script>
import SearchField from '@/components/SearchField.vue'

export default {
  name: 'Home',
  components: {
    SearchField
  }
}
</script>
