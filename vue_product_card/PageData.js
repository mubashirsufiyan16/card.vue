import { ref } from 'vue'

const currentpage = ref(1);

export function getCurrentPage() {
    return currentpage.value;
}

export function setCurrentPage(pageNumber) {
    currentpage.value = Number(pageNumber);
}