import React from 'react'
import Link from 'next/link'

export default async function page({ params }) {

    const { id } = await params

    //funcion buscar notas (localhost:3000/notes/{id}) = trae una nota por id y la muestra en pantalla      

    const nota = {
        id: 1, 
        title: 'Arrays', 
        content: 'Los arrays son estructuras de datos que permiten almacenar múltiples valores en una sola variable. En JavaScript, los arrays pueden contener cualquier tipo de dato, incluyendo otros arrays y objetos. Los arrays se definen utilizando corchetes [] y los elementos se separan por comas. Por ejemplo: const miArray = [1, "hola", true, [2, 3], {nombre: "Juan"}];',
        video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
        }

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
    
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
            <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            {nota.title}
            </h1>    
        </div>

        <p className='text-justify'>
            {nota.content}
        </p>

        */ Ejemplo de como funcionan los arrays */
        <section className='w-full h-64 my-8 p-6 rounded-lg flex flex-col bg-zinc-800 text-white font-semibold justify-between'>
            <p className='text-lg font-semibold'>Ejemplo de arrays</p>
            <pre className='text-sm text-white bg-black p-4 rounded-md overflow-x-auto p-2'>
                <code>
{`
    [
        {id: 1, title: 'Nota 1', content: 'Este es el contenido de la nota'},
        {id: 2, title: 'Nota 2', content: 'Este es el contenido de la nota'},
        {id: 3, title: 'Nota 3', content: 'Este es el contenido de la nota'},
    ]   
`}                </code>    
            </pre>
        </section>

        </main>
    </div>
    )
}

