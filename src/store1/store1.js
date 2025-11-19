import axios from 'axios'
import { create } from 'zustand'

const URL = 'http://localhost:3000/data'

export const useBear = create((set, get) => ({
    data: [],
    info: {},
    getTodo: async () => {
        try {
            const { data } = await axios.get(URL)
            set({ data })
        } catch (error) {
            console.error(error);
        }
    },
    deleteTodo: async (id) => {
        try {
            await axios.delete(`${URL}/${id}`)
            get().getTodo()
        } catch (error) {
            console.error(error);
        }
    },
    addTodo: async (text, age) => {
        try {
            await axios.post(`${URL}`, { name: text, age })
            get().getTodo()
        } catch (error) {
            console.error(error);
        }
    },
    
}))