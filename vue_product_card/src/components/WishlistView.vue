<script setup>
import { useWishlistStore } from '../assets/wishitem';
import BaseCard from './BaseCard.vue';
import Card from './Card.vue';

const store = useWishlistStore()

store.wishlist.forEach((data) => {
})

function handleRemove(id) {

    store.remove(id)
}
</script>

<template>
    <ul>
        <li class="wrapper" v-for="product in store.wishlist">
            <BaseCard>
                <template #card-img-slot>
                    <img :src="product.image" alt="">
                    <button @click="handleRemove(product.id)">X</button>
                </template>
                <template #card-content-slot>
                    <h5>{{ product.description }}</h5>
                    <h5>{{ product.price }}</h5>
                </template>
            </BaseCard>
        </li>
    </ul>
</template>

<style scoped>
.wrapper {
    display: grid;
    grid-template-columns: repeat(4fr);
    width: 10%;
    padding-top: 40px;
    list-style: none;
}

h5 {
    display: flex;
    text-align: center;
    justify-content: center;
    font-weight: 50;
    color: rgb(53, 151, 213);
}

img {
    width: 100%;
    height: 200px;
    object-fit: cover;
}

button {
    cursor: pointer;
    position: absolute;
    top: 10px;
    right: 10px;
    background-color: black;
    color: white;
    border: 2px solid black;
    border-radius: 30px;
}

ul {
    display: flex;
}
</style>