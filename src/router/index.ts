import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../store/user'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: () => import('../views/Login.vue') },
    { 
      path: '/main', 
      component: () => import('../layout/MainView.vue'),
      children: [
        { path: 'list', component: () => import('../views/BookList.vue') },
        { path: 'add', component: () => import('../views/BookAdd.vue') },
        { path: 'edit/:id', component: () => import('../views/BookEdit.vue') }
      ]
    }
  ]
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  if (to.path !== '/' && !userStore.isLoggedIn) {
    next('/')
  } else {
    next()
  }
})

export default router