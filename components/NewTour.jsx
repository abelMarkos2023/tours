'use client'

import { generateTourResponse } from '@/utils/actions/chat.action'
import { useMutation } from '@tanstack/react-query'
import React, { useState } from 'react'
import toast from 'react-hot-toast'

const NewTour = () => {
    const [tourData, setTourData] = useState(null)

    const { isPending, mutate } = useMutation({
        mutationFn: generateTourResponse,
        onSuccess: (response, destination) => {
            setTourData(response)
            toast.success(`Tour created for ${destination.city}, ${destination.country}!`)
        },
        onError: (error, destination) => {
            console.error('Error creating tour:', error)
            toast.error(`Failed to create tour for ${destination.city}, ${destination.country}`)
        }
    })

    const handleSubmit = (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)
        const destination = Object.fromEntries(formData)
        
        if (!destination.city || !destination.country) {
            toast.error('Please enter both city and country')
            return
        }
        
        mutate(destination)
    }

    return (
        <div>
            <h1 className="text-2xl mb-4">Create New Tour</h1>
            <form className='max-w-2xl mb-8' onSubmit={handleSubmit}>
                <div className='flex gap-2 mb-4'>
                    <input type="text" name="city" className="flex-1 p-2 input input-bordered border-gray-300 rounded-md" placeholder='City' />
                    <input type="text" name="country" className='flex-1 p-2 input input-bordered border-gray-300 rounded-md' placeholder='Country' />
                </div>
                <button 
                    className='w-full p-2 cursor-pointer bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-400' 
                    type='submit'
                    disabled={isPending}
                >
                    {isPending ? 'Creating Tour...' : 'Create Tour'}
                </button>
            </form>

            {tourData && (
                <div className='max-w-2xl bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md'>
                    <h2 className='text-xl font-semibold mb-4'>Your Tour Plan</h2>
                    <div className='whitespace-pre-wrap text-slate-700'>{tourData}</div>
                </div>
            )}
        </div>
    )
}

export default NewTour