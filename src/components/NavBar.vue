<template>
  <div class="w-full h-32 md:h-24 relative">
    <img
      src="../assets/lines.svg"
      class="object-cover max-w-full w-full h-32 md:h-24"
    />
    <div class="absolute top-4 left-0 right-0 md:inset-0 flex items-center px-5 justify-between">
      <router-link to="/" class="flex-grow-none w-32">
        <img alt="Radix logo" src="../assets/logo.svg" class="h-8" />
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

export default defineComponent({
  name: 'NavBar',
  components: {
    SearchField
  }
})
</script>
