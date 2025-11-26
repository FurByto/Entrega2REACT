import { useEffect, useState } from "react"
import { getUnProducto } from "../../asyncmock"
import ItemDetail from "../ItemDetail/ItemDetail"
import { useParams } from "react-router-dom"

const ItemDetailContainer=()=>{

const [producto, setProducto] = useState(null)
const params = useParams()
console.log("ItemDetailContainer~params:", params)

useEffect(()=>{
    getUnProducto(params.id)
    .then(respuesta => setProducto(respuesta))
}, [])

  return (
    <div> 
        <h1>{params.cat}</h1>
        <ItemDetail {...producto} />  
        <button>Agregar al carrito</button>  
    </div>
    
  )
}

export default  ItemDetailContainer