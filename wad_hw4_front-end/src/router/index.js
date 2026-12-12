import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ContactUsView from '../views/ContactUsView.vue';
import LoginView from '../views/LoginView.vue';
import SignupView from '../views/SignupView.vue';
import AddPostView from '../views/AddPostView.vue';
import PostView from '../views/PostView.vue';
import PostsView from '../views/PostsView.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    beforeEnter: async (to, from, next) => {
      let authResult = await auth.authenticated();
      if (!authResult) {
        next('/login')
      } else {
        next();
      }
    }
  },
  {
    path: '/contactus',
    name: 'contactus',
    component: ContactUsView
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView
  },
  {
    path: '/signup',
    name: 'signup',
    component: SignupView
  },
  {
    path: '/addpost',
    name: 'addpost',
    component: AddPostView
  },
  {
    path: '/post',
    name: 'post',
    component: PostView
  },
  {
    path: '/posts',
    name: 'posts',
    component: PostsView
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router