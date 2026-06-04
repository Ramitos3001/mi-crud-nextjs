if (!global._productos) {
  global._productos = [
    { id: 1, nombre: 'Laptop', precio: 1299.99, stock: 15 },
    { id: 2, nombre: 'Mouse', precio: 29.99, stock: 50 },
    { id: 3, nombre: 'Teclado', precio: 89.99, stock: 30 },
  ]
  global._nextId = 4
}

export const getProductos = () => [...global._productos]

export const getProductoById = (id) =>
  global._productos.find((p) => p.id === Number(id)) ?? null

export const createProducto = ({ nombre, precio, stock }) => {
  const nuevo = { id: global._nextId++, nombre, precio: Number(precio), stock: Number(stock) }
  global._productos.push(nuevo)
  return nuevo
}

export const updateProducto = (id, { nombre, precio, stock }) => {
  const i = global._productos.findIndex((p) => p.id === Number(id))
  if (i === -1) return null
  global._productos[i] = { id: Number(id), nombre, precio: Number(precio), stock: Number(stock) }
  return global._productos[i]
}

export const deleteProducto = (id) => {
  const i = global._productos.findIndex((p) => p.id === Number(id))
  if (i === -1) return false
  global._productos.splice(i, 1)
  return true
}
