<template>

  <section id="posts" class="feed-wrapper">

    <!-- the feed -->
    <ul class="feed" v-for="post in posts" :key="post.id">
      <router-link :to="'/post/' + post.id">
        <p> {{ formatDate(post.creationTime) }} </p>
        <p> {{ post.body }} </p>
      </router-link>
    </ul>

    <!-- add post and delete all buttons -->
    <div class="buttons">
      <button @click="$router.push('/addpost')">Add post</button>
      <button @click="deleteAllPosts">Delete all</button>
    </div>

  </section>

</template>


<script>

export default {
  name: 'PostsComponent',
  data() {
    return {
      posts: []
    }
  },
  methods: {
    // fetching the posts from the back-end and putting them into a variable
    fetchPosts() {
      fetch(`http://localhost:3000/api/posts/`, { credentials: 'include' })
        .then((response) => response.json())
        .then((data) => (this.posts = data))
        .catch((err) => console.log(err.message));
    },
    // delete all posts function
    deleteAllPosts() {
      fetch("http://localhost:3000/api/posts", {
        method: "DELETE",
        credentials: 'include'
      })
        .then((response) => {
          if (response.ok) {
            this.posts = [];
          }
        })
        .catch((err) => console.log(err.message));
    },
    // formatting the date
    formatDate(isoString) {
      const date = new Date(isoString)
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    },
  },
  // activates the post fetching function
  mounted() {
    this.fetchPosts();
    console.log("mounted");
  },
}
</script>

<style scoped>
</style>
