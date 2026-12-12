<template>

  <form>
    <label> Email </label>
    <input type="email" name="email" required v-model="email" placeholder="Email">
    <label> Password </label>
    <input type="password" name="password" required v-model="password" placeholder="Password">
  </form>
  
  <div>
    <button @click="login"> Login </button> or
    <button @click='this.$router.push("/signup")' class="center"> Signup </button>
  </div>

</template>

<script>
export default {
  name: 'LoginComponent',
  data() {
    return {
      email: '',
      password: ''
    }
  },
  methods: {
    login() {
      var data = { email: this.email, password: this.password };
      return fetch("http://localhost:3000/auth/login", {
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