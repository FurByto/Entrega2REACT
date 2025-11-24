import React from 'react'
import "./Item.css"

const Item = (id, nombre, precio, img) => {
  return (
    <div className="cardProducto">
        <img src={img} alt={nombre} />
        <h3>Nombre: {nombre}</h3>
        <p>Precio {precio}</p>
        <h3>ID: {id}</h3>
        <button>Ver detalles</button>
    </div>)}

export default Item