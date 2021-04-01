import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'
import Home from '@/views/Home.vue'
import Account from '@/views/Account.vue'
import Transaction from '@/views/Transaction.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/accounts/:id',
    name: 'Account',
    component: Account
  },
  {
    path: '/transactions/:id',
    name: 'Transaction',
    component: Transaction
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
