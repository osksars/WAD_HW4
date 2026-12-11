<template>
  <div class="home">
  <router-view></router-view>
  <posts-component></posts-component>
  </div>
</template>

<script>
import PostsComponent from '@/components/PostsComponent.vue'

// @ is an alias to /src

export default {
  name: 'HomeView',
  components: {
  }
}
</script>
