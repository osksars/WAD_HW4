<template>
  <HeaderComponent></HeaderComponent>

  <!-- contacts info -->
  <div class="form">
    <h2>Contacts</h2>
    <p>Email: postit@example.com</p>
    <p>Phone: +386 1 234 5678</p>
    <p>Address: Večna pot 113, 1000 Ljubljana</p>
  </div>
</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';

export default {
  name: 'ContactUsView',
  components: {
    HeaderComponent
  }
}
</script>