<template>
  
  <div>
    <router-link to="/">Update</router-link> or
    <router-link to="/">Delete</router-link>
  </div>

</template>

<script>
export default {
  name: 'PostComponent',
  props: {
    postId: {
      type: Number,
      required: true
    }
  },
  data () {
    return {
      posts: []
    }
  },
  async mounted () {
    const response = await fetch('http://localhost:3000/api/posts')
    this.posts = response.find((p) => p.postId === this.postId)
  },
  methods: {
    formatDate (isoString) {
      const date = new Date(isoString + 'T00:00:00')
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    }
  }
}

</script>

<style scoped>
</style>
