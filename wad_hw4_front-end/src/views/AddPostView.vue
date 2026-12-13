<template>

  <HeaderComponent />
  <AddPostComponent />

</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import AddPostComponent from '@/components/AddPostComponent.vue';

export default {
  name: 'AddPostView',
  components: {
    HeaderComponent,
    AddPostComponent
  }
}
</script>

<style scoped>
</style>