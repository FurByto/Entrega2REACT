import React from 'react'
import "./CartWidget.css"

const CartWidjet = () => {
    const imgCarro= "https://thumbs.dreamstime.com/z/ejemplo-del-icono-tractor-y-carro-122338055.jpg?ct=jpeg"
  return (
    <div className='CarritoSum'> 
        <strong>4</strong>       
        <img src={imgCarro} alt="Imagen de carro de compras" className='img'/>        
    </div>
  )
}

export default CartWidjet