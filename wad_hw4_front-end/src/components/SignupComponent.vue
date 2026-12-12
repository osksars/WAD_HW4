<template>

  <form>
    <label> Email </label>
    <input v-model="email" placeholder="Email">
    <label> Password </label>
    <input v-model="password" placeholder="Password">
  </form>

  <div>
    <button @click="signup" class="center"> Singup </button>
  </div>

</template>

<script>
export default {
  name: 'SignupComponent',
  data() {
    return {
      email: '',
      password: ''
    }
  },
  props: {
  },
  methods: {
    signup() {
      var data = { email: this.email, password: this.password };
      fetch("http://localhost:3000/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json", },
        credentials: 'include',
        body: JSON.stringify(data)
      })
        .then((response) => response.json())
        .then(() => {
          console.log(data);
          location.assign("/");
        })
        .catch((e) => {
          console.log("error");
        });
    }
  }
}
</script>

<style scoped>
</style>