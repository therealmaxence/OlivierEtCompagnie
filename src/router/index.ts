import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Horraires from '../views/Horraires.vue'
import RequestAppointment from '../views/RequestAppointment.vue'
import ServiceDescription from '../views/ServiceDescription.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'maintenance',
            component: () => import('../views/Maintenance.vue')
        },
        {
            path: '/preview-home',
            name: 'home',
            component: Home
        },
        {
            path: '/horraires',
            name: 'horraires',
            component: Horraires
        },
        {
            path: '/rendez-vous',
            name: 'request-appointment',
            component: RequestAppointment
        },
        {
            path: '/service/:id',
            name: 'service-details',
            component: ServiceDescription
        }
    ],
    scrollBehavior(to) {
        if (to.hash) {
            return {
                el: to.hash,
                behavior: 'smooth',
            }
        }
        return { top: 0 }
    }
})

export default router
