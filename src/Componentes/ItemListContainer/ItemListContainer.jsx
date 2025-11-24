import React, { useEffect, useState } from 'react'
import "./ItemListContainer.css"
import { getProductos } from '../../asyncmock'
import ItemList from '../ItemList/ItemList'


const ItemListContainer = () => {

  const [ productos, setProductos] = useState([])
  
  useEffect(()=>{
    getProductos()
      .then(respuesta => setProductos(respuesta))
      .catch(error => console.log(error))
  },[])


  return (
    <>
        <h2> Mis productos</h2>
        <ItemList productos={productos}/>
    </>
  )
}

export default ItemListContainer