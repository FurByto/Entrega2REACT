import React from 'react'

import "./NavBar.css"
import CartWidjet from '../CartWidget/CartWidget'

const Navbar = () => {
  return (
    <header className='header'>
        <h1>Agroinsumos</h1>
        <nav>
            <ul>
                <li>Fertilizantes</li>
                <li>Fungicidas</li>
                <li>Herbicidas</li>
                <li>Insecticidas</li>
            </ul>
        </nav>

        <div>
          <CartWidjet/>  
        </div>        
        
    </header>
  )
}

export default Navbar