import { useState } from 'react'
import { useEffect } from 'react'
import { getProductos } from './asyncmock'


import './App.css'
import ItemListContainer from './Componentes/ItemListContainer/ItemListContainer'
import Navbar from './Componentes/NavBar/NavBar'
import ItemDetailContainer from './Componentes/ItemDetailContainer/ItemDetailContainer'


import { Route, Routes, useParams } from 'react-router-dom'


function App() {

  const param= useParams()
  //const productos = getProductos()
  //console.table(productos)
  return (
    <>
      <div>
        <Navbar/>
      </div>
      <Routes>
        {/*<Route path="/" element={<ItemListContainer/>} />
        <Route path="/fertilizantes" element={<p>fertilizantes</p>} />
        <Route path="/fungicidas" element={<p>fungicidas</p>} />
        <Route path="/herbicidas" element={<p>herbicidas</p>} />
        <Route path="/insecticidas" element={<p>insecticidas</p>} />
        <Route path="/carrito" element={<p>carrito</p>} />*/}


        <Route path="/" element={<ItemListContainer/>} />
        <Route path='/categorias/:cat' element={<ItemListContainer/>}></Route>
        <Route path='/detalle/:id' element={<ItemDetailContainer/>}></Route>        
        <Route path="/carrito" element={<p>carrito</p>} />
        


      </Routes>
      
      {/*<div>        
        <ItemListContainer/>

      </div>
      <div><ItemDetailContainer/></div>*/}
    </>
  )
}

export default App