import Book from "@/components/Book.vue";
import type { BookInCart } from "@/models/Book";
import { defineStore } from "pinia";

interface bookInCartState {
    isLoading: boolean,
    data: BookInCart[],
    error: string | null
}

export const useCartStore = defineStore('carrito', {
    state: (): bookInCartState => {
        return ({
            isLoading: false,
            data: [],
            error: null,
        })

    },

    actions: {
        addBook(id: number, title: string, author: string, price: number, qty: number) {
            // Buscar si ya existe el libro
            const libroExistente = this.data.find(l => l.id === id)
            if (libroExistente) { libroExistente.qty++ } else {

                //  Construcción del objeto
                const nuevoLibroEnCarrito = {
                    id,
                    title,
                    author,
                    price,
                    qty,
                }
                this.data.push(nuevoLibroEnCarrito)
            };
        },

        removeBook(id: number) {
            // Buscar libro en carrito
            this.data = this.data.filter(l => l.id !== id)
        },
        clearCart() {
            this.data = [];
        },
    },

    getters: {
        totalLibros(state) {
            return state.data.length;
        },
        importeTotal(state) {
            let totalAPagar = 0
            for (const libro of state.data) {
                totalAPagar += libro.price * libro.qty
            }
            return totalAPagar
        },
    },


})