<template>
  <!-- the addpost form for adding a new post -->
  <div class="form">
    <h3>Add Post</h3>
    <label for="body">Body</label>
    <input type="text" id="body" placeholder="body" required v-model="body" />
    <button @click="addPost">Add</button>
  </div>
</template>

<script>
export default {
  name: 'AddPostComponent',
  data() {
    return {
      body: ''
    };
  },
  methods: {
    // the addpost function (gets triggered when the add post button is clicked on)
    addPost() {
      fetch("http://localhost:3000/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json" // telling the server that the content we are sending is of JSON type
        },
        credentials: 'include', // passing the JWT cookie to the server
        body: JSON.stringify({ body: this.body })
      })
        .then((response) => {
          if (response.ok) {
            this.$router.push("/"); // returns the user to home
          } else {
            console.log("Failed to add post");
          }
        })
        .catch((err) => console.log(err.message));
    }
  }
};
</script>