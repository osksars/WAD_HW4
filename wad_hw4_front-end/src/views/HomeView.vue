<template>
  <header-component></header-component>

  <div class="home">
    <posts-component></posts-component>
  </div>

  <div>
    <button @click="logout"> Logout </button>
  </div>

</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import PostsComponent from '@/components/PostsComponent.vue';

export default {
  name: 'HomeView',
  components: {
    HeaderComponent,
    PostsComponent
  },
  methods: {
    logout() {
      fetch("http://localhost:3000/auth/logout", {
        credentials: 'include'
      })
        .then((response) => response.json())
        .then((data) => {
          console.log('jwt removed');
          location.assign("/"); // why redirect to the home directory?
        })
        .catch((e) => {
          console.log("error logout");
        });
    }
  }
}
</script>

<style scoped>
</style>