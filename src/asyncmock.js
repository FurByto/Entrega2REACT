//Va a simular la conexion a una base de datos

const misProductos = [
{id: 1, nombre: "fungicida pepito", precio:  500, cat: "fungicida", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-ybhOGZ1k4DrB4QFXGOeZDoUOW_gOW1I-vg&s"},
{id: 2, nombre: "insecticida jose", precio:  300, cat: "insecticida", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoubxIFg607EkMzi3k0mVKQhfgVZPUhAwrMg&s"},
{id: 3, nombre: "herbicida RoundUp", precio:  200, cat: "herbicida", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9LA0ufmon4l8LCP-P0uqoqtYBcEuOYX95uw&s"},
]

//crear una funcion para buscar productos

export const getProductos = () => {
    return new Promise ((resolve)=>{
        setTimeout(()=>{
            resolve(misProductos)
        }, 2000)
    })
}

export const getUnProducto = (id) => {
    return new Promise ((resolve)=>{
        setTimeout(()=>{
            const producto = misProductos.find(item=> item.id ==id)
            resolve(producto)
        }, 2000)
    })
}