<template>
  <header-component></header-component>

  <div>
    <router-link to="/login">Logout</router-link>
  </div>

  <div class="home">
    <!-- <router-view></router-view> -->
    <posts-component></posts-component>
  </div>

</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';

export default {
  name: 'HomeView',
  components: {
    HeaderComponent
  }
}
</script>

<style scoped>
</style>