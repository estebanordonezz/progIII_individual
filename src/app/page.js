import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center py-16">

      {/* Hero */}
      <section className="text-center mb-16">

        <h1 className="text-4xl font-bold mb-4">
          Bienvenido a mi App de Notas
        </h1>

        <p className="text-gray-600 mb-6">
          Organiza tus ideas de forma simple y rápida
        </p>

        <Link
          href="/notes"
          className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-700 inline-block"
        >
          Ir a notas
        </Link>

      </section>


      <div className="text-center mb-16">
        <p className="text-center text-gray-500 mt-2">
          Caracteristicas principales de nuestra app
        </p>
      </div>

      {/* Características */}
      <section className="flex gap-6">

        <div className="p-6 bg-white rounded shadow text-black">
          📝 Crear notas
        </div>

        <div className="p-6 bg-white rounded shadow text-black">
          📂 Organizar
        </div>

        <div className="p-6 bg-white rounded shadow text-black">
          ⚡ Rápido
        </div>

      </section>

    </div>
  );
}
