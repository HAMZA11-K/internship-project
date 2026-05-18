import { createRouter, createWebHistory } from 'vue-router'
import HomeView     from '../views/HomeView.vue'
import AboutView    from '../views/AboutView.vue'
import LoginView    from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import ChatView     from '../views/ChatView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/',         name: 'home',     component: HomeView     },
    { path: '/home',     redirect: '/'                              },
    { path: '/about',    name: 'about',    component: AboutView    },
    { path: '/login',    name: 'login',    component: LoginView    },
    { path: '/register', name: 'register', component: RegisterView },
    { path: '/chat',     name: 'chat',     component: ChatView,
      meta: { requiresAuth: true }
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ]
})

router.beforeEach((to) => {
  const me = localStorage.getItem('vc_me')
  if (to.meta.requiresAuth && !me) return { name: 'login' }
})

export default router