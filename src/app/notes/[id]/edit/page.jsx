import Link from 'next/link';
import React from 'react'

export default function EditNote({ params }) {

    return (
        <section className='flex p-20 justify-center items-center w-full'>
            <form className="flex flex-col flex-1 p-6 rounded-lg bg-zinc-800 font-sans">

                <Link href={"/notes"} className='text-white text-sm font-medium mb-4'>
                    &larr; Back to Notes
                </Link> 

                <p className='text-white text-lg font-semibold'>Edit Note</p>

                <input type="text" placeholder='Title' className='p-2 rounded-md mt-4' />
                <textarea placeholder='Content' className='p-2 rounded-md mt-4' rows={10} />
                <button className='bg-blue-500 text-white p-2 rounded-md mt-4'>Save</button>    

            </form>
        </section>
    );
}