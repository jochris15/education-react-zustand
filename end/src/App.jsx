
import { BrowserRouter, Routes, Route } from "react-router";
import Counter from "./views/Counter";
import Todos from "./views/Todos";
import BaseLayout from "./views/BaseLayout";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<BaseLayout />}>
            <Route path="/" element={<Counter />} />
            <Route path="/todos" element={<Todos />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
