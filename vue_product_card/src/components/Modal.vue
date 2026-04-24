<script setup>
import BaseCard from './BaseCard.vue';

defineEmits(['close-order', 'confirm-modal'])
defineProps({
    product: Object
})
</script>
<template>
    <div class="modal-backdrop" @click.self="$emit('close-modal')">
        <div class="modal-card">
            <BaseCard>
                <template #card-img-slot>
                    <img :src="product.image" />
                </template>
                <template #card-content-slot>
                    <h2>{{ product.name }}</h2>
                    <p>{{ product.description }}</p>
                    <p>{{ product.price }}</p>

                    <div class="btn-container">
                        <button @click="$emit('confirm-order')">Confirm Order</button>
                        <button @click="$emit('close-modal')">Cancel Order</button>
                    </div>
                </template>
            </BaseCard>
            <button class="close-button" @click="$emit('close-modal')">X</button>
        </div>
    </div>
</template>

<style scoped>
.modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    background-color: rgba(0, 0, 0, .5);
    display: flex;
    justify-content: center;
    align-items: center;
}

.modal-card {
    position: relative;
    height: 60%;
    width: 40%;
}

img {
    height: 100%;
    width: 100%;
    object-fit: cover;
}

h2 {
    text-align: center;
    font-size: 20px;
    color: white;
}

p {
    text-align: center;
    font-size: 20px;
    color: white;
}



button {
    color: whitesmoke;
    background: rgb(93, 150, 6);
    padding: 5px;
    cursor: pointer;
    border-radius: 19px;

}

button:hover {
    transition: all 400ms linear;
    transform: scale(1.1);
}

.btn-container {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 5px;
    gap: 5px;
}

.close-button {
    position: absolute;
    top: 10px;
    right: 10px;
    background-color: black;
    color: goldenrod;
    border: 2px solid black;
}
</style>