<template>

  <section id="posts" class="feed-wrapper">

    <!-- the feed -->
    <ul class="feed" v-for="post in posts" :key="post.id">
      <router-link :to="'/post/' + post.id">
        <li>
          {{ formatDate(post.creationTime) }}
        </li>
        <li>
          {{ post.body }}
        </li>
      </router-link>
    </ul>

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
    fetchPosts() {
      fetch(`http://localhost:3000/api/posts/`, { credentials: 'include' })
        .then((response) => response.json())
        .then((data) => (this.posts = data))
        .catch((err) => console.log(err.message));
    },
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
    formatDate(isoString) {
    const date = new Date(isoString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  },
  },
  mounted() {
    this.fetchPosts();
    console.log("mounted");
  },
}
</script>

<style scoped>
</style>
