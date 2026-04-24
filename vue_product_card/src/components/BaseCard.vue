<template>
    <div class="card">
        <div class="img-wrapper">
            <slot name="card-img-slot">Broken Image</slot>
        </div>
        <slot name="card-content-slot">No content</slot>
    </div>

</template>

<style scoped>
.card {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    border-radius: 20px;
    background-color: rgb(31, 27, 27);
    overflow: hidden;
    padding-bottom: 20px;
}

.img-wrapper {
    overflow: hidden;
    width: 100%;
    height: 70%;
    position: relative;
}
</style>