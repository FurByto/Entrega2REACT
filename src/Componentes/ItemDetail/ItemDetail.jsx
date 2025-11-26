import React from 'react'

export const ItemDetail = ({id, nombre, precio, cat, img}) => {
  return (
    <div>
        <h2>Nombre {nombre}</h2>
        <h3>Precio de contado ar$ {precio}</h3>
        <h3>ID {id}</h3>
        <img src={img} alt={nombre} />
        <h5>Descripción:  categoría {cat}</h5>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis non necessitatibus natus ducimus! In aliquid consequatur quas placeat dicta, cumque, dolores eum molestias debitis suscipit accusantium obcaecati officiis nemo consectetur!</p>


    </div>
  )
}

export default ItemDetail