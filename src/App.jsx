import { useState } from 'react'
import { useEffect } from 'react'
import { getProductos } from './asyncmock'


import './App.css'
import ItemListContainer from './Componentes/ItemListContainer/ItemListContainer'
import Navbar from './Componentes/NavBar/NavBar'



function App() {
  return (
    <>
    <div>
      <div>
        <Navbar/>
      </div>
        
        <ItemListContainer descripcion={"Fungicida"}/>
    
      </div>
    </>
  )
}

export default App