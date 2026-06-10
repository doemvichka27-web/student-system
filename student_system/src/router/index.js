import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/auth/LoginView.vue'
import StudentManagement from '../views/admin/StudentManagement.vue'
import TeacherManagement from '../views/admin/TeacherManagement.vue'
import PaymentManagement from '../views/admin/PaymentManagement.vue'
import Dashboard from '@/views/admin/Dashboard.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView
  },
  {
    path: '/admin/dashboard',
    name: 'AdminDashboard',
    component: Dashboard
  },
  {
    path: '/admin/students',
    name: 'AdminStudents',
    component: StudentManagement
  },
  {
    path: '/admin/teachers',
    name: 'AdminTeachers',
    component: TeacherManagement
  },
  {
    path: '/admin/payments',
    name: 'AdminPayments',
    component: PaymentManagement
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router