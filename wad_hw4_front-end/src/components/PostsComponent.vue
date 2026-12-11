<template>
  <section id="posts" class="feed-wrapper">

    <p>Feed load</p>
    <ul class="feed">
      <!-- one PostComponent per post; each one reads its own data from the store -->
      <li v-for="id in postIds" :key="id">
        <post-component :post-id="id"></post-component>
      </li>
    </ul>
  </section>
</template>

<script>
import PostComponent from './PostComponent.vue'

export default {
  name: 'PostsComponent',
  props: {
  }
}
</script>

<style scoped>
</style>
