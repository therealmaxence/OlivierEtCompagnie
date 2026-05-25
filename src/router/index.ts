import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Horaires from '../views/Horaires.vue'
import RequestAppointment from '../views/RequestAppointment.vue'
import ServiceDescription from '../views/ServiceDescription.vue'
import Maintenance from '../views/Maintenance.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/maintenance',
            name: 'maintenance',
            component: Maintenance
        },
        {
            path: '/',
            name: 'home',
            component: Home
        },
        {
            path: '/horaires',
            name: 'horaires',
            component: Horaires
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
