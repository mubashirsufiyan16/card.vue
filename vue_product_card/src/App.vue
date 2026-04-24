<script setup>
import { onMounted } from 'vue';
import { useWishlistStore } from './assets/wishitem';
import CardList from './components/CardList.vue';
const store = useWishlistStore()
onMounted(() => {
  store.load()
  console.log()
})
</script>

<template>
  <nav class="home-li">
    <ul>
      <li>
        <RouterLink to="/">Home</RouterLink>
      </li>
      <li>
        <RouterLink to="/">About</RouterLink>
      </li>
      <li>
        <RouterLink to="/">Contact </RouterLink>
      </li>
      <li>
        <RouterLink to="/">Blog</RouterLink>
      </li>
      <li>
        <RouterLink to="/wishlist">View Wishlist</RouterLink>
      </li>
    </ul>
  </nav>
  <RouterView />
</template>

<style scoped>
.home-li {
  border: 2px solid black;
  height: 40px;
  background-color: rgb(75, 45, 134);
  width: 90%;
  margin: 10px 50px 0px 0px;
  display: flex;
  text-align: center;
  justify-content: center;
  padding-right: 20px;
  padding-top: 10px;
  border-radius: 30px;
  margin-left: 55px;


}

ul {
  display: flex;
  font-size: 25px;
  gap: 20px;
  font-family: Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif;
  text-decoration: none;
  list-style: none;
}

li a {
  text-transform: uppercase;
  text-decoration: none;
  color: rgba(172, 165, 168, 0.807);

}

ul li a:hover {

  color: aliceblue;
  transition: all 500ms ease;
}
</style>
