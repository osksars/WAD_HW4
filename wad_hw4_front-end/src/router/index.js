import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/contactus',
    name: 'contactus',
    component: () => import('../views/ContactUsView.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../components/LoginComponent.vue')
  },
  {
    path: '/signup',
    name: 'signup',
    component: () => import('../components/SignupComponent.vue') 
  },
  {
    path: '/addpost',
    name: 'add post',
    component: () => import('../components/AddPostComponent.vue')
  },
  {
    path: '/post',
    name: 'post',
    component: () => import('../components/PostComponent.vue')
  },
  {
    path: '/posts',
    name: 'posts',
    component: () => import('../components/PostsComponent.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router