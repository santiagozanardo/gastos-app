'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default function Home() {

  const [user, setUser] = useState<any>(null)

  async function loadUser() {

    const {
      data: { user }
    } = await supabase.auth.getUser()

    console.log(user)

    setUser(user)
  }

  async function signInWithGoogle() {

    await supabase.auth.signInWithOAuth({
      provider: 'google'
    })
  }

  async function logout() {

    await supabase.auth.signOut()

    setUser(null)
  }

  useEffect(() => {

    loadUser()

  }, [])

  if (!user) {

    return (
      <div style={{ padding: 20 }}>

        <h1>App de gastos</h1>

        <button onClick={signInWithGoogle}>
          Login con Google
        </button>

      </div>
    )
  }

  return (
    <div style={{ padding: 20 }}>

      <h1>Bienvenido {user.email}</h1>

      <br />

      <Link href="/expenses/new">
        <button>
          Nuevo gasto
        </button>
      </Link>

      <br /><br />

      <Link href="/categories/new">
        <button>
          Nueva categoría
        </button>
      </Link>

      <br /><br />

      <button onClick={logout}>
        Logout
      </button>

    </div>
  )
}
