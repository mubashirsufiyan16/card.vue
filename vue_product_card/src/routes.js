import { createWebHistory, createRouter } from 'vue-router'

import CardList from './components/CardList.vue';
import ProductDetail from './components/ProductDetail.vue';
import WishlistView from './components/WishlistView.vue';
 export const routes = [
    {
        name: 'wishlist',
        path: '/wishlist',
        component: WishlistView
    },

    {
        name: 'cardlist',
        path: '/',
        component: CardList
    }, {
        name: 'productlist',
        path: '/product/:id',
        component: ProductDetail
    }
]
const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router;