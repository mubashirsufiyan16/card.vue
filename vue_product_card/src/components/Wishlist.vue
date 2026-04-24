<script setup>
import { useWishlistStore } from '../assets/wishitem';

defineProps({
    product: Object
})
const store = useWishlistStore()


const HandleClick = (product) => {
    store.addToWishlist(product)
}
</script>

<template>

    <button @click="HandleClick(product)" class="w-btn">Add To Wishlist</button>

</template>


<style scoped>
.w-btn {
    text-decoration: none;
    color: black;
    background: rgb(228, 235, 34);
    border: 2px solid rgb(66, 62, 62);
    border-radius: 8px;
    font-family: 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
    font-size: larger;
    height: 50px;
    margin-left: 25%;
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
}

.w-btn:hover {
    transition: all 500ms linear;
    cursor: pointer;
    background: #000;
    color: yellowgreen
}
</style>