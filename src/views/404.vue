<template>
  <div class="max-w-4xl mx-auto px-5 mt-8">
    <div class="border border-rGray rounded-md bg-rGrayLight p-7 pb-9 text-2xl font-thin">
      <div class="text-rBlack mb-8">{{ $t('404.title')}} "{{ $route.query.term }}"</div>
      <div class="text-rGrayDark mb-8 w-full max-w-md pr-8">{{ $t('404.contentOne')}}</div>
      <div class="text-rGrayDark">{{ $t('404.contentTwo')}}</div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

const NotFound = defineComponent({
})

export default NotFound
</script>
