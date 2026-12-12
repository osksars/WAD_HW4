<template>

  <section id="posts" class="feed-wrapper">

    <!-- the feed -->
    <ul class="feed" v-for="post in posts" :key="post.id">
      <a :href="'/api/posts' + post.id">
        <li>
          {{ post.creationTime }}
        </li>
        <li>
          {{ post.body }}
        </li>
      </a>
    </ul>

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
      fetch(`http://localhost:3000/api/posts/`)
        .then((response) => response.json())
        .then((data) => (this.posts = data))
        .catch((err) => console.log(err.message));
    },
  },
  formatDate(isoString) {
    const date = new Date(isoString + 'T00:00:00')
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  },
  mounted() {
    this.fetchPosts();
    console.log("mounted");
  },
}
</script>

<style scoped>
</style>
