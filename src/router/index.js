import { createRouter, createWebHistory } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import AnalysisPage from '@/views/AnalysisPage.vue'
import ExpensesPage from '@/views/ExpensesPage.vue'
import NotFoundPage from '@/views/NotFoundPage.vue'
import SignInPage from '@/views/SignInPage.vue'
import SignUpPage from '@/views/SignUpPage.vue'

const routes = [
  {
    path: '/',
    component: AppLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/expenses'
      },
      {
        path: 'analysis',
        name: 'AnalysisPage',
        component: AnalysisPage
      },
      {
        path: 'expenses',
        name: 'ExpensesPage',
        component: ExpensesPage
      }
    ]
  },
  {
    path: '/signin',
    name: 'SignIn',
    component: SignInPage,
    meta: { guestOnly: true }
  },
  {
    path: '/signup',
    name: 'SignUp',
    component: SignUpPage,
    meta: { guestOnly: true }
  },
  {
    path: '/:pathMatch(.*)*',
    component: NotFoundPage,
    name: 'NotFound'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to) => {

  const user = localStorage.getItem('user')

  const requiresAuth = to.matched.some(
    record => record.meta.requiresAuth
  )

  const guestOnly = to.matched.some(
    record => record.meta.guestOnly
  )

  if (requiresAuth && !user) {
    return '/signin'
  }

  if (guestOnly && user) {
    return '/'
  }
})

export default router

