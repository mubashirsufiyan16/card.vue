import { defineStore } from 'pinia'

export const useWishlistStore = defineStore('wishlist', {
    state: () => ({
        wishlist: []
    }),
    actions: {
        addToWishlist(product) {
            this.wishlist.push(product)
            this.save()
        },
        remove(id) {
            for (let i = 0; i < this.wishlist.length; i++) {
                if (this.wishlist[i].id === id) {
                    this.wishlist.splice(i, 1)
                    this.save()
                }
            }
        },
        save() {
            localStorage.setItem('Wishlist', JSON.stringify(this.wishlist))
        },
        load() {
            this.wishlist = JSON.parse(localStorage.getItem('Wishlist'))
        },
        isWishlisted(id) {
            // console.log(id)
            for (let i = 0; i < this.wishlist.length; i++) {
                if (this.wishlist[i].id === id) {
                    return true
                }
            }
            return false
        }
    }
});
