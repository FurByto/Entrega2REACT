import React from 'react'
import "./Item.css"
import { Link } from 'react-router-dom'

const Item = ({id, nombre, precio, img, categoria}) => {

  return (
    <div className="cardProducto">
        <h1>Producto: {nombre}</h1>
        <h2>Precio: ar$ {precio}</h2>
        <h4>{id}</h4>
        <img src={img} alt={nombre} />
        <h5>Cat: {categoria}</h5>      
           
        
        <button>
          <Link to = {`/detalle/${id}`}> Ver detalles </Link>
        </button>
        
    </div>)}

export default Item
