'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default function NewExpensePage() {

  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [categoryId, setCategoryId] = useState('')

  const [categories, setCategories] = useState<any[]>([])

  async function loadCategories() {

    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name')

    console.log(data)
    console.log(error)

    if (data) {
      setCategories(data)
    }
  }

  async function saveExpense() {

    const { data, error } = await supabase
      .from('expenses')
      .insert([
        {
          description: description,
          amount: Number(amount),
          category_id: categoryId || null
        }
      ])

    console.log(data)
    console.log(error)

    if (!error) {

      alert('Gasto guardado')

      setDescription('')
      setAmount('')
      setCategoryId('')
    }
  }

  useEffect(() => {
    loadCategories()
  }, [])

  return (
    <div style={{ padding: 20 }}>

      <Link href="/">
        ← Volver
      </Link>

      <h1>Nuevo gasto</h1>

      <input
        type="text"
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Monto"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <select
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
      >

        <option value="">
          Seleccionar categoría
        </option>

        {categories.map((category) => (
          <option
            key={category.id}
            value={category.id}
          >
            {category.name}
          </option>
        ))}

      </select>

      <br /><br />

      <button onClick={saveExpense}>
        Guardar gasto
      </button>

    </div>
  )
}