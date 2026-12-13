<template>
  <!-- the login form -->
  <div class="form">
    <form @submit.prevent="login">
      <div>
        <label>Email</label>
        <input type="email" required v-model="email" placeholder="Email">
      </div>
      <div>
        <label>Password</label>
        <input type="password" required v-model="password" placeholder="Password">
      </div>
      <p v-if="message" class="error">{{ message }}</p>
      <button type="submit">Login</button> or
      <button type="button" @click="$router.push('/signup')">Signup</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'LoginComponent',
  data() {
    return {
      email: '',
      password: '',
      message: ''
    }
  },
  methods: {
    // the login function (gets triggered when the login button is clicked on)
    async login() {
      this.message = '';
      try {
        const response = await fetch("http://localhost:3000/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: 'include',
          body: JSON.stringify({ email: this.email, password: this.password })
        });
        const data = await response.json();
        if (!response.ok) {
          this.message = data.error || "Login failed";
          return;
        }
        this.$router.push("/");
      } catch (e) {
        this.message = "Could not reach the server";
      }
    }
  }
}
</script>

<style scoped>
.error {
  color: #c0392b;
}
</style>