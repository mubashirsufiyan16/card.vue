<template>
  <BaseCard>
    <template #card-img-slot>
      <img :src="product.image" />
    </template>
    <template #card-content-slot>
      <h2>{{ product.name }}</h2>
      <p>{{ product.description }}</p>
      <p>{{ product.price }}</p>
      <button>{{ product.order }}</button>
    </template>
  </BaseCard>
  <div class="buttons-wrapper">
    <button @click="$emit('open-modal', product)" class="btn-shared-btn">
      Place Order
    </button>


    <!-- go to detail button -->
    <DetailButton :product="product" />

  </div>
  <Wishlist v-if="!store.isWishlisted(product.id)" :product />



</template>
<script setup>
import BaseCard from './BaseCard.vue';
import { DetailButton } from 'mubashir-ui';
import Wishlist from './Wishlist.vue';
import { useWishlistStore } from '../assets/wishitem';

defineProps({
  product: {
    type: Object, default: {
      name: "",
      id: "",
      description: "",
      price: "",
      images: ""
    }
  },
})

const store = useWishlistStore()
defineEmits(['open-modal'])

</script>

<style scoped>
img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

h2 {
  color: aliceblue;
  font-family: 'Courier New', Courier, monospace;
  text-align: center;
  border-radius: 10px;
  margin-bottom: 20px;
}

p {
  font-family: saira 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS';
  color: thistle;
  background-color: chocolate;
  font-size: 27px;
  text-align: center;
}

button {
  color: green;
}



.buttons-wrapper {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin: 15px;
}

.btn-shared-btn {
  background: rgb(228, 235, 34);
  color: black;
  border: 2px solid rgb(66, 62, 62);
  border-radius: 8px;
  font-family: 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
  font-size: larger;
  height: 50px;
  padding: 0 20px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-shared-btn:hover {
  background: #000;
  color: yellowgreen;
}


.btn:hover {
  transition: all 500ms linear;
  cursor: pointer;
  background: #000;
  color: yellowgreen
}

.card:hover {
  transform: scale(1.1);
  transition: all 500ms linear;
  cursor: pointer;
}

.buttons-wrapper {
  display: flex;

}
</style>