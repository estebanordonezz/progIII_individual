import React from 'react';
import Link from 'next/link';

export default function Contact() {
    return (
        <div className="flex flex-col items-center py-16">

        {/* Título */}
        <section className="text-center mb-10">

            <h1 className="text-4xl font-bold mb-4">
            Contacto
            </h1>

            <p className="text-gray-600">
            ¿Tienes alguna consulta? Completa el formulario.
            </p>

        </section>


        {/* Formulario */}
        <section className="w-full max-w-lg bg-white p-8 rounded-lg shadow">

            <form className="flex flex-col gap-4">

            <input
                type="text"
                placeholder="Nombre"
                className="border p-3 rounded text-black"
            />

            <input
                type="email"
                placeholder="Correo"
                className="border p-3 rounded text-black"
            />

            <textarea
                placeholder="Escribe tu mensaje"
                rows="5"
                className="border p-3 rounded text-black"
            ></textarea>

            <button
                className="bg-blue-500 text-white py-3 rounded hover:bg-blue-700"
            >
                Enviar
            </button>

            </form>

        </section>

        </div>
    );
}
