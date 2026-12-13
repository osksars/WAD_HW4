<template>
  <!-- the signup form -->
  <div class="form">
    <form @submit.prevent="signup">
      <div>
        <label>Email</label>
        <input type="email" required v-model="email" placeholder="Email">
      </div>
      <div>
        <label>Password</label>
        <input type="password" required v-model="password" placeholder="Password">
      </div>
      <p v-if="message" class="error">{{ message }}</p>
      <button type="submit">Signup</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'SignupComponent',
  data() {
    return {
      email: '',
      password: '',
      message: ''
    }
  },
  methods: {
    // the signup method that communicates with the back-end
    async signup() {
      this.message = '';
      try {
        const response = await fetch("http://localhost:3000/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: 'include',
          body: JSON.stringify({ email: this.email, password: this.password })
        });
        const data = await response.json();
        if (!response.ok) {
          this.message = data.error || "Signup failed";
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
  color: #c0392b
}
</style>