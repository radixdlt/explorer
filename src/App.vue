<template>
  <div class="antialiased">
    <NavBar />
    <main>
      <router-view/>
    </main>
  </div>
</template>

<script lang="ts">
import NavBar from '@/components/NavBar.vue'
export default {
  name: 'Home',
  components: {
    NavBar
  }
}
</script>
