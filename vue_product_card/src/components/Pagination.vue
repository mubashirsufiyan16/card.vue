<script setup>
import { ref } from 'vue';

defineEmits([
    "changePage"
])

defineProps({
    currentpage: {
        type: Number,
        default: 1,
    },
    totalpage: {
        type: Number,
        required: true,
    }
})

const myValue = ref(3)

</script>
<template>
    <div class="pg-btn">
        <button data-testid="btn" v-for="pagenumber in totalpage" :key="pagenumber"
            @click="$emit('changePage', pagenumber, 'hello')">{{ pagenumber
            }}</button>
    </div>

</template>

<style scoped>
button {
    background-color: rgb(62, 62, 217);
    color: white;
    font-size: 25px;
    border-radius: 20px;
    border: 3px solid lightslategray;
    display: flex;
    justify-content: center;
    text-align: center;
    padding: 5px;
    margin-top: 45px;


}

.pg-btn {
    display: flex;
    gap: 10px;
    text-align: center;
    justify-content: center;
    margin-top: 10%;

}

button:hover {
    background-color: rgba(163, 163, 21, 0.766);
    color: black;
    transform: scale(1.1);
    transition: all 100ms linear;
}
</style>