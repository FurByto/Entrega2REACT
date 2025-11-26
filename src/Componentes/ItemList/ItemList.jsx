
import Item from '../Item/Item'

const ItemList = ({productos}) => {
      
  return (
    <div>
        {productos.map (producto => <Item key={producto.id} nombre={producto.nombre} id={producto.id} precio={producto.precio} img={producto.img} categoria={producto.cat}></Item>)
        }

    </div>
  )
}

export default ItemList