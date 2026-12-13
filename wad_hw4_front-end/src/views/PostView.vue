<template>

  <HeaderComponent />
  <PostComponent />

</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import PostComponent from '@/components/PostComponent.vue';

export default {
  name: 'PostView',
  components: {
    HeaderComponent,
    PostComponent
  }
}
</script>

<style scoped>
</style>