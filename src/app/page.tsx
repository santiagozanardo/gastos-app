'use client'

import { supabase } from '@/lib/supabase'

export default function Home() {

  async function signInWithGoogle() {

    await supabase.auth.signInWithOAuth({
      provider: 'google'
    })
  }

  return (
    <div style={{ padding: 20 }}>

      <h1>App de gastos</h1>

      <button onClick={signInWithGoogle}>
        Login con Google
      </button>

    </div>
  )
}
