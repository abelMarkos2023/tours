import Link from 'next/link'
import React from 'react'

const Tours = () => {
  return (
    <div>
      <h1 className="text-2xl mb-4">Tours</h1>
      <Link href="/tours/new-tour" className='text-xl font-bold py-2 px-4 bg-blue-500 text-white rounded-md'>Create New Tour</Link>
      
    </div>
  )
}

export default Tours