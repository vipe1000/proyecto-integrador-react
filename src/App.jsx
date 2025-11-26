import Header from "./components/Header"
import Catalogo from "./components/Catalogo"
import CarritoDeCompras from "./components/CarritoDeCompras"
import Alta from "./components/Alta"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import APIContextProvider from "./components/context/APIContext"
  
function App() {

  return (
    <>
      <APIContextProvider>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Catalogo />} />
            <Route path="/productos" element={<Catalogo />} />
            <Route path="/categoria/:id" element={<Catalogo />} />
            <Route path="/alta" element={<Alta />} />
            <Route path="/carrito" element={<CarritoDeCompras />} />
          </Routes>
        </BrowserRouter>
      </APIContextProvider>
    </>
  )
}

export default App
