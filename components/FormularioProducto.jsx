'use client'

import { useState, useEffect } from 'react'

const vacio = { nombre: '', precio: '', stock: '' }

export default function FormularioProducto({ productoEditando, onSubmit, onCancelar, cargando }) {
  const [form, setForm] = useState(vacio)
  const editando = productoEditando !== null

  useEffect(() => {
    if (productoEditando) {
      setForm({ nombre: productoEditando.nombre, precio: productoEditando.precio, stock: productoEditando.stock })
    } else {
      setForm(vacio)
    }
  }, [productoEditando])

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const ok = await onSubmit({ nombre: form.nombre, precio: Number(form.precio), stock: Number(form.stock) || 0 })
    if (ok) setForm(vacio)
  }

  return (
    <form onSubmit={handleSubmit} className="border p-4 mb-6 flex flex-col gap-3 max-w-md">
      <h2 className="font-bold text-lg">{editando ? 'Editar producto' : 'Nuevo producto'}</h2>

      <input
        name="nombre"
        value={form.nombre}
        onChange={handleChange}
        placeholder="Nombre"
        required
        className="border px-3 py-1"
        disabled={cargando}
      />
      <input
        name="precio"
        type="number"
        min="0"
        step="0.01"
        value={form.precio}
        onChange={handleChange}
        placeholder="Precio"
        required
        className="border px-3 py-1"
        disabled={cargando}
      />
      <input
        name="stock"
        type="number"
        min="0"
        value={form.stock}
        onChange={handleChange}
        placeholder="Stock"
        className="border px-3 py-1"
        disabled={cargando}
      />

      <div className="flex gap-2">
        <button type="submit" disabled={cargando} className="border px-4 py-1">
          {editando ? 'Actualizar' : 'Agregar'}
        </button>
        {editando && (
          <button type="button" onClick={onCancelar} className="border px-4 py-1">
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
