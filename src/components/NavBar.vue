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
      <div class="flex-grow hidden md:block">
        <div class="max-w-4xl mx-auto py-5">
          <SearchField msg="Welcome to Your Vue.js App" />
        </div>
      </div>
      <router-link
        to="/"
        class="text-rGrayDark hover:text-rGrayLight flex items-center flex-grow-0 h-6 lg:h-8 w-32"
      >
        <svg
          width="19"
          height="25"
          viewBox="0 0 19 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          class="stroke-current"
        >
          <path
            d="M3.27832 10.1179V7.65369C3.27832 4.29719 5.99934 1.57617 9.35584 1.57617C12.7123 1.57617 15.4334 4.29719 15.4334 7.65369V10.1179"
            stroke-width="1.5"
            stroke-miterlimit="10"
          />
          <path
            d="M1 24.1503V9.9209H3.46252H15.2989H17.7614V23.4024H4.48513"
            stroke-width="1.5"
            stroke-miterlimit="10"
          />
        </svg>
        <span class="ml-4 text-rGray hover:text-rGrayLight leading-5"
          >Validators</span
        >
      </router-link>
    </div>
    <div class="block md:hidden px-4 bottom-4 right-0 left-0 absolute">
      <SearchField msg="Welcome to Your Vue.js App" />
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
