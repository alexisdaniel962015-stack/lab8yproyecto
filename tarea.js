//1.- Obtener los datos de la API https://dummyjson.com/products y mostrar el título de cada producto en la consola.
fetch('https://dummyjson.com/products')

.then(respuesta => {
    return respuesta.json()
})

.then(datos =>{
    datos.products.forEach (obj =>{
        console.log('Título del producto:')
 console.log(obj.title)
    })
})
.catch(error => console.error('Error:', error));

//2.-obtener los datos de la API https://dummyjson.com/products y mostrar el título de cada producto que tenga un precio mayor a 100 en la consola.
fetch('https://dummyjson.com/products')
.then(respuesta => {
    return respuesta.json()
})

.then(datos =>{
    datos.products.forEach (obj =>{
        if(obj.price > 100){
            console.log('Título del producto con precio mayor a 100:')
            console.log(obj.title)
        }
    })
})
.catch(error => console.error('Error:', error));

//3.-promediar el precio de todos los productos obtenidos de la API https://dummyjson.com/products y mostrar el resultado en la consola.
fetch('https://dummyjson.com/products')
.then(respuesta => {
    return respuesta.json()
})  
.then(datos =>{
const total = datos.products.reduce((acumulador, producto) => acumulador + producto.price, 0);
const promedio = total / datos.products.length;
console.log('Precio promedio de los productos:')
console.log(promedio)
})
.catch(error => console.error('Error:', error));
//4.-arreglo con titulo y precio final aplicando descuento a cada producto obtenido de la API https://dummyjson.com/products y mostrar el resultado en la consola.
fetch('https://dummyjson.com/products')
.then(respuesta => {
    return respuesta.json()
})
.then(datos =>{
    const productosConDescuento = datos.products.map(producto => {
        const precioFinal = producto.price * (1 - producto.discountPercentage / 100)
        return {
            title: producto.title,
            precioFinal: precioFinal.toFixed(2)
        }
    })
    console.log('Productos con descuento:')
    console.log(productosConDescuento)
}  )
.catch(error => console.error('Error:', error));
//5.-pedir al usuario un texto (prompt) y mostrar en la consola los títulos de los productos que contengan ese texto y filtrar por titulo.
const buscarProductos = async () => {
  try {
    const respuesta = await fetch('https://dummyjson.com/products');
    const datos = await respuesta.json()

    const texto = prompt('Ingrese un texto para buscar en los títulos de los productos:').toLowerCase();
    const productosFiltrados = datos.products.filter(producto => 
      producto.title.toLowerCase().includes(texto)
    )
    console.log(`Productos que contienen "${texto}":`)
    console.log(productosFiltrados.map(producto => producto.title))

  } catch (error) { console.error('Error:', error)
  }
}
buscarProductos();
//6.-agrupar los productos por categoría y mostrar el resultado en la consola.
const agruparPorCategoria = async () => {
    try {
        const respuesta = await fetch('https://dummyjson.com/products');
        const datos = await respuesta.json()

        const productosPorCategoria = datos.products.reduce((acumulador, producto) => {
            if (!acumulador[producto.category]) {
                acumulador[producto.category] = []
            }           acumulador[producto.category].push(producto)    
            return acumulador
        }, {})
        console.log('Productos agrupados por categoría:')
        console.log(productosPorCategoria)  
    } catch (error) {
        console.error('Error:', error)
    }
}
agruparPorCategoria();
//7 obtener el producto con el precio más alto y obtener los 5 mas caros y mostrar su título en la consola.
const obtenerproductosCaros = async () => {
    try {
        const respuesta = await fetch('https://dummyjson.com/products')
        const datos = await respuesta.json()
        const productosOrdenados = datos.products.sort((a, b) => b.price - a.price)
        const productoMasCaro = productosOrdenados[0]
        const cincoProductosMasCaros = productosOrdenados.slice(0, 5)
        console.log('Producto más caro:', productoMasCaro.title)
        console.log('Cinco productos más caros:')
        cincoProductosMasCaros.forEach(producto => console.log(producto.title))
    } catch (error) {
        console.error('Error:', error)
    }
}
obtenerproductosCaros();

// 8.-crear un carrito de compras y agregar productos al carrito, luego mostrar el total a pagar en la consola.
const carrito = async () => {
  try {
    // traemos 3 productos por su id
    const ids = [1, 2, 3];

    const productos = await Promise.all(// obtenemos los detalles de cada producto por su id
      ids.map(id => fetch(`https://dummyjson.com/products/${id}`).then(r => r.json()))
    );

    console.log('Productos en el carrito:');
    productos.forEach(producto => {
      console.log(`- ${producto.title}: $${producto.price}`);
    });

    const total = productos.reduce((acumulador, producto) => {
      return acumulador + producto.price;
    }, 0);

    console.log(`Total a pagar: $${total.toFixed(2)}`);

  } catch (error) {
    console.error('Error:', error);
  }
};

carrito();
