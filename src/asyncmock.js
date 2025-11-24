//Va a simular la conexion a una base de datos

const misProductos = [
{id:1, nombre: "Yerba", precio:  500, img:"https://www.o10media.es/blog/wp-content/uploads/2023/01/tipos-paginas-web.jpg"},
{id:2, nombre: "Fideos", precio:  300, img:"https://www.o10media.es/blog/wp-content/uploads/2023/01/tipos-paginas-web.jpg"},
{id:3, nombre: "Arroz", precio:  200, img:"https://www.o10media.es/blog/wp-content/uploads/2023/01/tipos-paginas-web.jpg"},
]

//crear una funcion para buscar productos

export const getProductos = () => {
    return new Promise ((resolve)=>{
        setTimeout(()=>{
            resolve(misProductos)
        }, 2000)
    })
}