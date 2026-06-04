import { NextResponse } from 'next/server'
import { getProductos, createProducto } from '@/lib/db'

export async function GET() {
  return NextResponse.json(getProductos())
}

export async function POST(request) {
  const body = await request.json()
  if (!body.nombre?.trim() || body.precio == null || body.precio === '') {
    return NextResponse.json({ error: 'Nombre y precio son obligatorios' }, { status: 400 })
  }
  const producto = createProducto({ nombre: body.nombre.trim(), precio: body.precio, stock: body.stock ?? 0 })
  return NextResponse.json(producto, { status: 201 })
}
