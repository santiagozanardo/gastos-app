import Link from 'next/link'

export default function Home() {

  return (
    <div style={{ padding: 20 }}>

      <h1>App de gastos</h1>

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

    </div>
  )
}