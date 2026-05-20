import Link from 'next/link';
import React from 'react';

export default function Page() {
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
    
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
            <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Notas!!!
            </h1>    
            <Link href="/notes/create" className='text-blue-500 hover:text-blue-700'>
                Create Note
            </Link>
        </div>

        <section className='w-full h-64 my-8 p-6 rounded-lg flex flex-col bg-zinc-800 text-white font-semibold justify-between'>
            <div>
            <h1 className='font-semibold text-lg'>Componentes</h1>
            <p>Este es el contenido de la nota</p>
            </div>

            <div className="flex gap-4">

            <Link
            href={"/notes/1"}
            className='text-blue-500 hover:text-blue-700'
            >
                View Note
            </Link>

            <Link
            href={"/notes/1/edit"}
            className='text-blue-500 hover:text-blue-700'
            >
                Edit Note
            </Link>

            </div>
            
        </section>

        <section className='w-full h-64 my-8 p-6 rounded-lg flex flex-col bg-zinc-800 text-white font-semibold justify-between'>
            <div>
            <h1 className='font-semibold text-lg'>Rutas</h1>
            <p>Este es el contenido de la nota</p>
            </div>


            <div className="flex gap-4">

            <Link
            href={"/notes/2"}
            className='text-blue-500 hover:text-blue-700'
            >
                View Note
            </Link>

            <Link
            href={"/notes/2/edit"}
            className='text-blue-500 hover:text-blue-700'
            >
                Edit Note
            </Link>

            </div>


        </section>

        <section className='w-full h-64 my-8 p-6 rounded-lg flex flex-col bg-zinc-800 text-white font-semibold justify-between'>
            <div>
            <h1 className='font-semibold text-lg'>Layouts</h1>
            <p>Este es el contenido de la nota</p>
            </div>


            <div className="flex gap-4">

            <Link
            href={"/notes/3"}
            className='text-blue-500 hover:text-blue-700'
            >
                View Note
            </Link>

            <Link
            href={"/notes/3/edit"}
            className='text-blue-500 hover:text-blue-700'
            >
                Edit Note
            </Link>

            </div>


        </section>

        </main>
    </div>
    );
}