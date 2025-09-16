import productos from "../assets/productos.json"
import {useState, useEffect } from "react"

const CarritoDeCompras = () => {

    const [carrito, setCarrito] = useState(productos)


    const numeroAleatorio = () => {
        return Math.floor(Math.random() * productos.length) 
    }

    useEffect(() => {
        const producto1 = productos[numeroAleatorio()]
    const producto2 = productos[numeroAleatorio()]
        setCarrito([producto1, producto2]);

    }, []);    


     if (!carrito ||carrito.length == 0){
            
            <div className="container my-5">
                <div className="row">
                    <h2 className="text-center fw-light mb-3">Carrito de Compras</h2>
                    
                    <h3 className="text-danger fw-bold mb-3">Carrito vacio </h3>
                </div>
            </div>
            }


    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h2 className="text-center fw-light mb-3">Carrito de Compras</h2>
                    <table className="table">
                        <tbody>

                            {
                                carrito.map(item => (
                                    <tr key={item.id}>
                                        <td> <img src={item.foto} alt={item.nombre} width={60}></img></td>
                                        <td className="align-middle"> {item.nombre}</td>
                                        <td className="align-middle">{item.precio}</td>
                                        <td className="align-middle">1</td>
                                        <td className="align-middle">{item.precio}</td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default CarritoDeCompras