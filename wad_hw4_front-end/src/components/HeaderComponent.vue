<template>

  <header class="site-header">
    <nav class="nav">
      <router-link to="/">Home</router-link> |
      <router-link to="/contactus">Contact us</router-link>
    </nav>
  </header>
  
</template>

<script>
export default {
  name: 'HeaderComponent',
  props: {
  }
}
</script>

<style scoped>
</style>