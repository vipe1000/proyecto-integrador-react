import { APIContext } from "./context/APIContext";
import { useContext } from "react";

const Card = ({ item }) => {

    const {agregarProductoCarrito} = useContext(APIContext);

    return (
        <div className="col-md-4">
            <div className="card mb-4" width="18rem;">
                <img src={item.foto} className="card-img-top" alt={item.nombre}></img>
                    <div className="card-body">
                        <p className="card-title"><b>{item.nombre}</b></p>
                        <p className="card-text fw-light">{item.precio}</p>
                        <p className="card-text"><button className="btn btn-dark btn-sm fw-bold px-5" onClick={() => {agregarProductoCarrito(item.id)}}>Añadir al carrito</button></p>
                    </div>
            </div>
        </div>
    )
}

export default Card;