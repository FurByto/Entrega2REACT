import { useEffect, useState } from 'react'
import "./ItemListContainer.css"
import { getProductos } from '../../asyncmock'
import ItemList from '../ItemList/ItemList'
import { useParams } from 'react-router-dom'


const ItemListContainer = () => {

  const [ productos, setProductos] = useState([])

  const params = useParams()
  console.log("ItemListContainer~params:", params.cat)


  useEffect(()=>{
    getProductos(params.cat)
      .then(respuesta => setProductos(respuesta))
      .then(console.log ("consulta ok"))
      .then(console.table({productos}))
      .catch(error => console.log(error))
  },[])

  console.log({productos})

  return (
    <>
        <h2> Mis productos</h2>
        <ItemList productos={productos}/>
    </>
  )
}

export default ItemListContainer