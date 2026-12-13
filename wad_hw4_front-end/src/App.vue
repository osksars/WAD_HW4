<template>
  <div class="layout">
    <router-view />
    <footer class="bar footer">PostIt &copy; 2026</footer>
  </div>
</template>

<style>
body {
  margin: 0;
}

#app {
  font-family: "Courier New", Courier, monospace;
  color: #2c3e50;
  text-align: center;
}

.layout {
  max-width: 700px;
  margin: 0 auto;
  padding: 10px;
  box-sizing: border-box;
}

/* header and footer bars */
.site-header,
.bar {
  background: #bdbdbd;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 10px;
}

nav a {
  color: #2c3e50;
  text-decoration: none;
}

nav a.router-link-exact-active {
  font-weight: bold;
}

/* the "card" used by login/signup/add post/a post */
.form {
  background: #e9f0df;
  border-radius: 12px;
  padding: 20px;
  max-width: 380px;
  margin: 20px auto;
}

.form label {
  margin-right: 8px;
}

input,
textarea {
  border: none;
  border-radius: 8px;
  padding: 8px 12px;
  margin: 6px 4px;
  font-family: inherit;
}

button {
  background: #8aaee0;
  color: #fff;
  border: none;
  border-radius: 14px;
  padding: 6px 18px;
  margin: 6px 4px;
  font-family: inherit;
  cursor: pointer;
}

button:hover {
  background: #6f95cc;
}

/* home page posts */
.feed {
  list-style: none;
  padding: 0;
  margin: 10px auto;
  max-width: 380px;
}

.feed a {
  display: block;
  background: #d9d9d9;
  border-radius: 8px;
  padding: 8px 12px;
  color: inherit;
  text-decoration: none;
}
</style>