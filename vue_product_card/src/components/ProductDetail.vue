<template>
    <div class="wrapper">
        <BaseCard>
            <template #card-img-slot>
                <img class="img" :src="product.image" />
            </template>
            <template #card-content-slot>
                <h2>{{ product.name }}</h2>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repellendus, voluptatibus!</p>
                <p>{{ product.description }}</p>
                <p>{{ product.price }}</p>
            </template>
        </BaseCard>

        
       <div>
         <RouterLink to="/"><button>BACK</button></RouterLink>
         <button>Add To Wishlist</button>
        </div>
        
    </div>
   
</template>

<script setup>

import { useRoute, useRouter } from 'vue-router';
import { getData } from '../assets/productsData';
import { computed, onMounted, watch, watchEffect } from 'vue';
import BaseCard from './BaseCard.vue';
import Button from './DetailButton.vue';
import Wishlist from './Wishlist.vue';

defineProps({product:Object})

const route = useRoute();
const id = computed(() => {
    return route.params.id
});
const product = computed(() => {
    return getData(id.value)
});
console.log(id.value)

if (id.value > 13) {
    alert('PAGE NOT FOUND 404')

}


</script>

<style scoped>

.wrapper {
    margin: 8% 23%;
    width: 500px;
    height: 400px;
    color: white;
    justify-content: center;
    text-align: center;
  

}

.wrapper button {
    color: white;
    background: #000;
    border: 20px;
    border-radius: 20%;
    font-size: larger;
    margin-top: 20px;
    width: 60%;
    height: 45px;
    cursor: pointer;
}

.wrapper button:hover {
    transform: scale(1.1);
    transition: all 1s ease;
}

.img {
    width: 80%;
    height: 100%;
}
</style>