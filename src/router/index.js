import {createRouter, createWebHistory} from 'vue-router'

const routes = [
    {
        path: '/',
        name: 'Perkenalan',
                component: () => import('../components/perkenalan.vue')
    },

    {
        path: '/',
        name: 'Tentangdiri',
                component:  () => import('../components/biodata.vue')
    }

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router