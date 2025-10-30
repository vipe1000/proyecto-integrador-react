import { useContext, useEffect, useState } from "react"
import { APIContext } from "./context/APIContext";


const Alta = () => {
    const { productos, agregarProductoCatalogo, editarProductoCatalogo, eliminarProductoCatalogo } = useContext(APIContext);
    const [nombre, setNombre] = useState("D.O.N. Issue 7")
    const [precio, setPrecio] = useState("169999")
    const [stock, setStock] = useState("10")
    const [marca, setMarca] = useState("Adidas")
    const [categoria, setCategoria] = useState("Hombre")
    const [detalles, setDetalles] = useState("Preparate para un nuevo Don. Las D.O.N. Issue #7 son las últimas zapatillas exclusivas de adidas Basketball y la superestrella Donovan Mitchell. Diseñadas para lucir elegantes y modernas, estas zapatillas de básquet de alto rendimiento apoyan el tipo de movimientos que hacen de Spida uno de los talentos más dinámicos del juego. ")
    const [foto, setFoto] = useState("https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/47e212a033874a3e9d81a8acdbc0c95f_9366/D.O.N._Issue_7_Blanco_JS1299_01_00_standard.jpg")
    const [envio, setEnvio] = useState(true)
    const [desHabilitarEnvio, setDesHabilitarEnvio] = useState(true)
    const [modoEdicion, setmodoEdicion] = useState(false)
    const [idProducto, setIdProducto] = useState()


    const vaciarFormulario = () => {
        setNombre("");
        setPrecio("");
        setStock("");
        setMarca("");
        setCategoria("");
        setDetalles("");
        setFoto("");
        setEnvio(false);
    }

    const guardarProducto = () => {
        const producto = { nombre, precio, stock, marca, categoria, detalles, foto, envio };
        agregarProductoCatalogo(producto);
        vaciarFormulario();     
    }

    const editarItem = (id) => {
        vaciarFormulario();
        setmodoEdicion(true);
        setIdProducto(id)
        const producto = productos.find(item => item.id == id);
        setNombre(producto.nombre);
        setPrecio(producto.precio);
        setStock(producto.stock);
        setMarca(producto.marca);
        setCategoria(producto.categoria);
        setDetalles(producto.detalles);
        setFoto(producto.foto);
        setEnvio(producto.envio);

    }

    const cancelarEdicion = () => {
        vaciarFormulario();
        setmodoEdicion(false)
        setIdProducto(0)
    }

    const actualizarProducto = () => {
        const producto = {nombre, precio, stock, marca, categoria, detalles, foto, envio};
        editarProductoCatalogo(idProducto, producto)
        cancelarEdicion()
    }

    const eliminarItem = (id) => {
        const confirmar = confirm("desea eliminar el producto #" + id + "?");
        if (confirmar) {
            eliminarProductoCatalogo(id);
        }
    }


    useEffect(() => {
        (nombre != "" && precio != "" && stock != "" && marca != "" && categoria != "" && detalles != "" && foto != "") ? setDesHabilitarEnvio(false) : setDesHabilitarEnvio(true)
    })

    return (
        <div className="container">
            <div className="row my-5">
                <div className="col-md-6 offset-md-3">
                    <h3 className="text-center fw-light mb-3">Alta de Producto</h3>
                </div>
            </div>
            <form>

                <div className="mb-3">
                    <label className="form-label">Nombre</label>
                    <input type="text" className="form-control" value={nombre} onChange={(e) => { setNombre(e.target.value) }} ></input>
                </div>
                <div className="mb-3">
                    <label className="form-label">precio</label>
                    <input type="text" className="form-control" value={precio} onChange={(e) => { setPrecio(e.target.value) }}></input>
                </div>
                <div className="mb-3">
                    <label className="form-label">Stock</label>
                    <input type="text" className="form-control" value={stock} onChange={(e) => { setStock(e.target.value) }}></input>
                </div>
                <div className="mb-3">
                    <label className="form-label">Marca</label>
                    <input type="text" className="form-control" value={marca} onChange={(e) => { setMarca(e.target.value) }}></input>
                </div>
                <div className="mb-3">
                    <label className="form-label">Categoria</label>
                    <input type="text" className="form-control" value={categoria} onChange={(e) => { setCategoria(e.target.value) }}></input>
                </div>
                <div className="mb-3">
                    <label className="form-label">Detalles</label>
                    <input type="text" className="form-control" value={detalles} onChange={(e) => { setDetalles(e.target.value) }}></input>
                </div>
                <div className="mb-3">
                    <label className="form-label">Foto</label>
                    <input type="text" className="form-control" value={foto} onChange={(e) => { setFoto(e.target.value) }}></input>
                </div>
                <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input" disabled={desHabilitarEnvio} checked={envio} value={envio} onChange={(e) => { setEnvio(envio ? false : true) }} ></input>
                    <label className="form-check-label" >Envio Gratis!</label>
                </div>
                <button type="button" className="btn btn btn-dark fw-bold  me-1 " onClick={modoEdicion ? actualizarProducto : guardarProducto}>{modoEdicion ? "Actualizar" : "Guardar"}</button>
                {modoEdicion && <button type="button" className="btn btn btn-dark fw-bold " onClick={cancelarEdicion}>Cancelar</button>}

            </form>
            <div className="row">
                <div className="col-md-12 ">
                    {productos.length == 0 ? <h3 className="text-center fw-bold text-danger mb-3">No hay productos!</h3> : <table className="table">
                        <tbody>

                            {
                                productos.map(item => (
                                    <tr key={item.id} className={item.id == idProducto ? "table-active" : " "}>
                                        <td> <img src={item.foto} alt={item.nombre} width={60}></img></td>
                                        <td className="align-middle"> {item.nombre}</td>
                                        <td className="align-middle">{item.precio}</td>
                                        <td className="align-middle">{item.stock}</td>
                                        <td className="align-middle">{item.precio}</td>
                                        <td className="align-middle">{item.categoria}</td>
                                        {/* <td className="align-middle">{item.detalles}</td> */}
                                        <td className="align-middle">{item.envio ? <b>Envio Gratis</b> : ""}</td>
                                        <td className="text-end align-middle"><button type="button" className="btn btn btn-dark fw-bold me-1" onClick={(e) => { editarItem(item.id) }}>Editar</button><button type="button" className="btn btn btn-dark fw-bold " disabled={modoEdicion} onClick={(e) => { eliminarItem(item.id) }} >Eliminar</button></td>
                                    </tr>
                                ))
                            }
                        </tbody>

                    </table>}

                </div>
            </div>
        </div>

    )
}

export default Alta