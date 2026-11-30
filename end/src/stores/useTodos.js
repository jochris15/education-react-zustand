import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import axios from 'axios'


const useTodos = create(
    devtools((set) => ({
        todos: [],
        loading: false,
        error: "",
        fetchTodos: async () => {
            set({ loading: true, error: null }, false, 'todos/fetchPending');
            try {
                const { data } = await axios.get("https://jsonplaceholder.typicode.com/todos")

                set({ loading: false, error: null, todos: data }, false, 'todos/fetchSuccess');
            } catch (error) {
                set({
                    error: error instanceof Error ? error.message : 'Gagal fetch data',
                    loading: false,
                },
                    false,
                    'products/fetchFailed'
                );
            }
        },
    }))
)

export default useTodos