'use client'

import { useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default function NewCategoryPage() {

  const [name, setName] = useState('')

  async function saveCategory() {

    const { error } = await supabase
      .from('categories')
      .insert([
        {
          name: name
        }
      ])

    console.log(error)

    if (!error) {

      alert('Categoría guardada')

      setName('')
    }
  }

  return (
    <div style={{ padding: 20 }}>

      <Link href="/">
        ← Volver
      </Link>

      <h1>Nueva categoría</h1>

      <input
        type="text"
        placeholder="Nombre categoría"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <button onClick={saveCategory}>
        Guardar categoría
      </button>

    </div>
  )
}