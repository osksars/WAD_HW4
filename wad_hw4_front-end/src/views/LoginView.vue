<template>

  <HeaderComponent></HeaderComponent>

  
  <SignupComponent></SignupComponent>
</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import SignupComponent from '@/components/SignupComponent.vue';

export default {
  name: 'LoginView',
  components: {
    HeaderComponent
  }
}
</script>

<style scoped>
</style>