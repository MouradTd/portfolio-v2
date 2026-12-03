import { createRouter, createWebHistory } from 'vue-router'
import { profile } from '@/data/portfolio'
import HomeView from '@/views/HomeView.vue'
import CvView from '@/views/CvView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { title: profile.name } },
    { path: '/cv', name: 'cv', component: CvView, meta: { title: `CV | ${profile.name}` } },
  ],
})

router.afterEach((to) => {
  if (typeof to.meta.title === 'string') {
    document.title = to.meta.title
  }
})

export default router