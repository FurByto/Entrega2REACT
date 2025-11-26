import React from 'react'

import "./NavBar.css"
import CartWidjet from '../CartWidget/CartWidget'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <header className='header'>
        <nav>
          <h1>
          <NavLink to ="/">Agroinsumos</NavLink>
          </h1>
        
            <ul>
                <li>
                  <NavLink to="/categorias/fertilizantes">Fertilizantes</NavLink>
                </li>
                <li>
                  <NavLink to="/categorias/fungicidas">Fungicidas</NavLink>
                </li>
                <li>
                  <NavLink to="/categorias/herbicidas">Herbicidas</NavLink>
                </li>
                <li>
                  <NavLink to="/categorias/insecticidas">Insecticidas</NavLink>
                </li>
            </ul>
        </nav>

        <div>
          <NavLink to="/carrito">
            <CartWidjet/>  
          </NavLink>
          
        </div>        
        
    </header>
  )
}

export default Navbar