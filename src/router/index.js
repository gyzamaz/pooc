import { createRouter, createWebHistory } from 'vue-router';
import { ROUTES } from '@/constants/routes';

import Home from '@/views/Home.vue';

const routes = [
  {
    path: ROUTES.HOME.path,
    name: ROUTES.HOME.name,
    component: Home
  },
  {
    path: ROUTES.TICKETS_LIST.path,
    name: ROUTES.TICKETS_LIST.name,
    component: () => import('@/views/tickets/ListView.vue')
  },
  {
    path: ROUTES.TICKET_DETAIL.path,
    name: ROUTES.TICKET_DETAIL.name,
    component: () => import('@/views/tickets/DetailView.vue'),
    props: true
  },
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue')
  },
  {
    path: '/:pathMatch(.*)*', 
    name: 'BadUrl',
    redirect: { name: 'NotFound' }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;