'use client'

import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import FormularioProducto from '@/components/FormularioProducto'
import ProductoCard from '@/components/ProductoCard'

export default function ProductosPage() {
  const [productos, setProductos] = useState([])
  const [productoEditando, setProductoEditando] = useState(null)
  const [cargando, setCargando] = useState(false)

  const cargarProductos = useCallback(async () => {
    const { data } = await axios.get('/api/productos')
    setProductos(data)
  }, [])

  useEffect(() => { cargarProductos() }, [cargarProductos])

  const handleSubmit = async (formData) => {
    setCargando(true)
    try {
      if (productoEditando) {
        const { data } = await axios.put(`/api/productos/${productoEditando.id}`, formData)
        setProductos((prev) => prev.map((p) => (p.id === data.id ? data : p)))
        setProductoEditando(null)
      } else {
        const { data } = await axios.post('/api/productos', formData)
        setProductos((prev) => [...prev, data])
      }
      return true
    } catch (err) {
      alert(err.response?.data?.error || 'Error al guardar')
      return false
    } finally {
      setCargando(false)
    }
  }

  const handleEliminar = async (id) => {
    await axios.delete(`/api/productos/${id}`)
    setProductos((prev) => prev.filter((p) => p.id !== id))
    if (productoEditando?.id === id) setProductoEditando(null)
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Productos</h1>

      <FormularioProducto
        productoEditando={productoEditando}
        onSubmit={handleSubmit}
        onCancelar={() => setProductoEditando(null)}
        cargando={cargando}
      />

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {productos.map((p) => (
          <ProductoCard
            key={p.id}
            producto={p}
            onEditar={setProductoEditando}
            onEliminar={handleEliminar}
          />
        ))}
      </div>
    </main>
  )
}
