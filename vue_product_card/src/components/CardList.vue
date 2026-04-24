<script setup>
import { computed, getCurrentInstance, onMounted, ref } from 'vue'
import { data } from '../assets/productsData'
import Card from './Card.vue'
import Modal from './Modal.vue'
import Pagination from './Pagination.vue'
import Wishlist from './Wishlist.vue'
import { setCurrentPage, getCurrentPage } from '../../PageData'

// Modal state
const showModal = ref(false)
const selectedProduct = ref(null)

// Products
const products = data // ✅ products define

//pagination data
const currentpage = ref(1);
const itemsPerpage = ref(3);
const totalpage = computed(() => {
    return Math.ceil(products.value.length / itemsPerpage.value)
})

// products to be displayed
const paginationProducts = computed(() => {
    return products.value.slice((currentpage.value - 1) * itemsPerpage.value
        , (currentpage.value - 1) * itemsPerpage.value + itemsPerpage.value)
})

// Functions
function openModal(product) {
    selectedProduct.value = product
    showModal.value = true
}

function closeModal() {
    showModal.value = false
}

function confirmOrder() {
    closeModal()
    alert("Order Confirmed")
}

function handleChangePage(pageNumber) {
    currentpage.value = pageNumber
    setCurrentPage(pageNumber)
}

onMounted(() => {
    currentpage.value = getCurrentPage();
})
</script>

<template>
    <ul class="card-list">
        <li v-for="product in paginationProducts" :key="product.id">
            <Card :product="product" @open-modal="openModal(product)" />
        </li>
    </ul>
    <!-- productcontrol -->
    <Pagination :currentpage="currentpage" :totalpage="totalpage" @change-page="handleChangePage" />
    <!-- Modal -->
    <Modal v-if="showModal" :product="selectedProduct" @close-modal="closeModal" @confirm-order="confirmOrder" />
</template>

<style scoped>
.card-list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    width: 70%;
    gap: 15px;
    padding-top: 40px;
    list-style: none;
    margin: 40px auto;
}

.card-list li {
    height: 400px;
}
</style>