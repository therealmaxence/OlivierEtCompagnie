import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Horraires from '../views/Horraires.vue'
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

let isSessionUnlocked = false;

router.beforeEach((to, _from, next) => {
    // Quick unlock via URL
    if (to.query.pwd === 'olivier') {
        isSessionUnlocked = true;
        const newQuery = { ...to.query };
        delete newQuery.pwd;
        return next({ path: to.path, query: newQuery, hash: to.hash });
    }

    if (!isSessionUnlocked && to.name !== 'maintenance') {
        return next({ name: 'maintenance' });
    }

    next();
});

export default router
