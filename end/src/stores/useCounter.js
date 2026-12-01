import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { devtools } from 'zustand/middleware'


const useCounter = create(
    devtools(
        immer((set) => ({
            counter: {
                firstNumber: 0,
                secondNumber: 0
            },
            // butuh pake immer supaya bisa mutate "immutable state" tanpa harus kembaliin object baru
            firstNumberIncrement: () => set((state) => {
                state.counter.firstNumber += 1
            }, false, "counter/firstNumberIncrement"),
            secondNumberIncrement: () => set((state) => {
                state.counter.secondNumber += 1
            }, false, "counter/secondNumberIncrement"),
            firstNumberDecrement: () => set((state) => {
                state.counter.firstNumber -= 1
            }, false, "counter/firstNumberDecrement"),
            secondNumberDecrement: () => set((state) => {
                state.counter.secondNumber -= 1
            }, false, "counter/secondNumberDecrement"),
            reset: () => set((state) => {
                state.counter.firstNumber = 0
                state.counter.secondNumber = 0
            }, false, "counter/reset")
        }))
    )
)

export default useCounter