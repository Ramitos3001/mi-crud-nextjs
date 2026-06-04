import { NextResponse } from 'next/server'
import { getProductoById, updateProducto, deleteProducto } from '@/lib/db'

export async function GET(_, { params }) {
  const producto = getProductoById(params.id)
  if (!producto) return NextResponse.json({ error: 'No encontrado' }, { status: 404 })
  return NextResponse.json(producto)
}

export async function PUT(request, { params }) {
  const body = await request.json()
  if (!body.nombre?.trim() || body.precio == null || body.precio === '') {
    return NextResponse.json({ error: 'Nombre y precio son obligatorios' }, { status: 400 })
  }
  const actualizado = updateProducto(params.id, { nombre: body.nombre.trim(), precio: body.precio, stock: body.stock ?? 0 })
  if (!actualizado) return NextResponse.json({ error: 'No encontrado' }, { status: 404 })
  return NextResponse.json(actualizado)
}

export async function DELETE(_, { params }) {
  const ok = deleteProducto(params.id)
  if (!ok) return NextResponse.json({ error: 'No encontrado' }, { status: 404 })
  return NextResponse.json({ message: 'Eliminado' })
}
