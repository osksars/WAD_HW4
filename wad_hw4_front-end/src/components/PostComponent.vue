<template>
  <!-- form in which you can edit the posts -->
  <div class="form">
    <h3>A Post</h3>
    <label for="body">Body</label>
    <input type="text" id="body" placeholder="body" required v-model="body" />
    <div class="buttons">
      <button @click="updatePost">Update</button>
      <button @click="deletePost">Delete</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PostComponent',
  data() {
    return {
      body: ''
    };
  },
  methods: {
    // fetches a specific post with a corresponding id (the functions gets triggered when a post is clicked on)
    fetchPost(id) {
      fetch(`http://localhost:3000/api/posts/${id}`, {
        credentials: 'include'
      })
        .then((response) => response.json())
        .then((data) => {
          this.body = data.body;
        })
        .catch((err) => console.log(err.message));
    },
    // updates an existing post (the functions gets triggered when the button is clicked on)
    updatePost() {
      const id = this.$route.params.id;
      fetch(`http://localhost:3000/api/posts/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: 'include',
        body: JSON.stringify({ body: this.body })
      })
        .then((response) => {
          if (response.ok) {
            this.$router.push("/");
          }
        })
        .catch((err) => console.log(err.message));
    },
    // deletes a specific post (the functions gets triggered when the button is clicked on)
    deletePost() {
      const id = this.$route.params.id;
      fetch(`http://localhost:3000/api/posts/${id}`, {
        method: "DELETE",
        credentials: 'include'
      })
        .then((response) => {
          if (response.ok) {
            this.$router.push("/");
          }
        })
        .catch((err) => console.log(err.message));
    }
  },
  // activates the function for fetching a single post
  mounted() {
    this.fetchPost(this.$route.params.id);
  }
};
</script>
