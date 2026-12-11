<template>
  <!-- ONE post. it only receives the post's id and gets all content from the Vuex store -->
  <article v-if="post" class="post">
    <div class="post-header">
      <div class="author-info">
        <img class="userPicture" :src="post.userPicture" :alt="'Avatar of ' + post.userName" />
        <span class="userName">{{ post.userName }}</span>
      </div>
      <span class="time">{{ formatDate(post.creationTime) }}</span>
    </div>

    <div class="post-body">
      <span class="postText">{{ post.postText }}</span>
      <img v-if="post.postPhoto" :src="post.postPhoto" :alt="'Photo from ' + post.userName" class="postPhoto" />
    </div>

    <div class="post-footer">
      <button class="like-btn" :class="{ liked: post.liked }" aria-label="Like this post" @click="like">👍</button>
      <span class="likes-count">{{ post.likes }} likes</span>
    </div>
  </article>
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
    },
    like () {
      this.$store.commit('toggleLike', this.postId)
    }
  }
}

</script>

<style scoped>
</style>
