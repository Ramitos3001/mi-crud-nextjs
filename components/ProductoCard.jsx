'use client'

export default function ProductoCard({ producto, onEditar, onEliminar }) {
  const { id, nombre, precio, stock } = producto

  const handleEliminar = () => {
    if (confirm(`¿Eliminar "${nombre}"?`)) onEliminar(id)
  }

  return (
    <div className="border p-4 flex flex-col gap-2">
      <p><strong>#{id}</strong> {nombre}</p>
      <p>Precio: ${precio}</p>
      <p>Stock: {stock}</p>
      <div className="flex gap-2">
        <button onClick={() => onEditar(producto)} className="border px-3 py-1">Editar</button>
        <button onClick={handleEliminar} className="border px-3 py-1">Eliminar</button>
      </div>
    </div>
  )
}
