# React Zustand
## What is Zustand?
Apa itu Zustand? [Zustand](https://zustand-demo.pmnd.rs/) adalah sebuah library global state management untuk React yang simple. Zustand memungkinkan kita untuk mengelola state aplikasi React secara lebih efisien dan mudah. 

**Global State Management** adalah sebuah konsep yang memungkinkan kita untuk menyimpan dan mengelola state (data) yang dapat diakses oleh berbagai komponen dalam aplikasi. Dengan menggunakan global state management, kita dapat menghindari masalah prop drilling (mengoper data melalui banyak komponen) dan membuat aplikasi lebih mudah untuk dikelola. Perubahan state terjadi secara `centralized` dan dapat diakses oleh semua komponen secara langsung.

## Why Zustand? 
[Comparison with other state management libraries](https://zustand.docs.pmnd.rs/learn/getting-started/comparison.html)

Zustand memiliki beberapa keunggulan dibandingkan dengan library state management lainnya, seperti `Redux`. Berikut adalah beberapa alasan mengapa kita harus menggunakan Zustand:
1. **Simplicity**: Zustand memiliki API yang sederhana dan mudah dipahami, sehingga kita dapat dengan cepat mengimplementasikan state management dalam aplikasi React.
2. **Performance**: Zustand menggunakan pendekatan yang efisien dalam mengelola state, sehingga dapat meningkatkan performa aplikasi. 
3. **No Boilerplate**: Zustand tidak memerlukan banyak kode boilerplate seperti Redux, sehingga kita dapat fokus pada logika aplikasi tanpa harus menulis banyak kode tambahan.
4. **Middleware Support**: Zustand mendukung penggunaan middleware, sehingga kita dapat menambahkan fitur tambahan seperti `immer`, `devtools`, dan lainnya.

## How to use Zustand?
Dokumentasi [Zustand Quick Start](https://docs.pmnd.rs/zustand/getting-started/quick-start)

Step by step untuk menggunakan Zustand dalam aplikasi React:
1. **Install Zustand**: install library Zustand 
    ```bash
    npm install zustand
    ``` 
2. **Create a Store**: Setelah menginstal, kita perlu membuat sebuah store untuk menyimpan state aplikasi. Store ini akan berisi state dan fungsi untuk mengubah state tersebut. Gunakan [create](https://zustand.docs.pmnd.rs/reference/apis/create.html) function dari Zustand untuk membuat store baru. Contoh : 
    ```js
    import { create } from 'zustand'
    // create(stateCreatorFn) -> digunakan untuk membuat store baru
    // by default, functionnya menerima parameter set, get, dan api
    // set -> digunakan untuk mengubah state dalam store
    // get -> digunakan untuk mengambil state saat ini dari store
    // api -> digunakan untuk mengakses method2 lain dari store, seperti subscribe, destroy, dan lainnya

    const useBear = create((set) => ({
        bears: 0,
        // penggunaan set jika butuh nilai state sebelumnya untuk mengubah state baru
        increasePopulation: () => set((state) => ({ bears: state.bears + 1 })),
        // penggunaan set jika tidak butuh nilai state sebelumnya untuk mengubah state baru
        removeAllBears: () => set({ bears: 0 }),
        // penggunaan set jika mendapatkan nilai baru dari parameter fungsi untuk mengubah state baru
        updateBears: (newBears) => set({ bears: newBears }),
    }))
    ```

3. **Use the Store in Components**: Setelah membuat store, kita dapat menggunakannya dalam komponen React untuk mengakses state dan fungsi yang telah didefinisikan.
    ```js
    function BearCounter() {
        const bears = useBear((state) => state.bears)
        return <h1>{bears} bears around here...</h1>
    }

    function Controls() {
        const increasePopulation = useBear((state) => state.increasePopulation)
        return <button onClick={increasePopulation}>one up</button>
    }
    ```
4. **DevTools** (Optional): Zustand juga mendukung integrasi dengan [Redux DevTools](https://github.com/reduxjs/redux-devtools) untuk mempermudah debugging state. Dengan DevTools, kita dapat melihat perubahan state secara real-time dan melakukan time-travel debugging di browser. Untuk mengaktifkan DevTools, kita perlu menambahkan middleware `devtools` saat membuat store.
    ```js
    import { create } from 'zustand'
    import { devtools } from 'zustand/middleware'

    const useBear = create(
        devtools((set) => ({
            bears: 0,
            // set mendapatkan argumen tambahan replaced? & action 
            // replaced? -> boolean, true jika state baru menggantikan state lama, false jika state baru digabungkan dengan state lama
            // action -> string, nama action yang dipanggil untuk mengubah state (hanya guna untuk debugging)
            removeAllBears: () => set({ bears: 0 }, false, 'removeAllBears'),
        }))
    )
    ```

lalu kita dapat mengakses DevTools dengan install extension [Redux DevTools](https://chrome.google.com/webstore/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd) di browser.

5. **Immer Library** (Optional): Zustand juga mendukung penggunaan library [Immer](https://immerjs.github.io/immer/) untuk mempermudah pengelolaan state yang kompleks (nested). Dengan Immer, kita dapat mengubah state secara langsung tanpa perlu menggunakan spread operator atau membuat salinan state secara manual.

- Install library Immer terlebih dahulu:
    ```bash
    npm install immer
    ```

- Dengan `Immer Library`:
    ```js
    import { create } from 'zustand'
    import { immer } from 'zustand/middleware/immer'

    const useBear = create(
        immer((set) => ({
            bears: { name: 'Rio', address: { city: 'Bogor' } },
            updateCity: (newCity) =>
            set((state) => {
                // Bisa langsung mutasi draft state
                state.bears.address.city = newCity
            }),
        }))
    )
    ``` 

- Tanpa `Immer Library`:
    ```js
    import { create } from 'zustand'

    const useBear = create((set) => ({
        bears: { name: 'Rio', address: { city: 'Bogor' } },
        updateCity: (newCity) =>
        set((state) => ({
            bears: {
                // harus di spread operator untuk membuat salinan state sebelum mengubahnya
                ...state.bears,
                address: {
                    ...state.bears.address,
                    city: newCity,
                },
            },
        })),
    }))
    ```