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
            }),
            secondNumberIncrement: () => set((state) => {
                state.counter.secondNumber += 1
            }),
            firstNumberDecrement: () => set((state) => {
                state.counter.firstNumber -= 1
            }),
            secondNumberDecrement: () => set((state) => {
                state.counter.secondNumber -= 1
            }),
            reset: () => set((state) => {
                state.counter.firstNumber = 0
                state.counter.secondNumber = 0
            })
        }))
    )
)

export default useCounter