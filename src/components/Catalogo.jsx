import productos from "../assets/productos.json"
import Card from "./Card"

const Catalogo  = () => {
    if (!productos ||productos.length == 0){
            
            <div className="container my-5">
                <div className="row">
                    <h2 className="text-center fw-light mb-3">Listado de Productos</h2>
                    
                    <h3 className="text-danger fw-bold mb-3">No hay productos!  </h3>
                </div>
            </div>
    }

    return (    
        
            <div className="container my-5">
                <div className="row">
                    <h2 className="text-center fw-light mb-3">Listado de Productos</h2>
                    {
                    productos.map( item => (
                        <Card  key ={item.id} item={item}/>  
                        ))
                    }
                </div>
            </div>

    )
}

export default Catalogo;