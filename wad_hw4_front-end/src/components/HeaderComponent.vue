<template>

<!-- the header (routes to home and to the contacts page) -->
  <header class="site-header">
    <nav class="nav">
      <router-link to="/">Home</router-link> |
      <router-link to="/contacts">Contacts</router-link>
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