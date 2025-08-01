import React from 'react'

function Navbar() {
    return (
        <div>
            <nav className='bg-gray-600 text-white p-4 flex justify-between m-12'>
                <h1 className='text-xl font-bold'>Sanjana Mahesh</h1>
                <ul className='flex gap-4'>
                    <li>
                        <a href="" className='hover:text-yellow-400'>Home</a>
                    </li>
                    <li>
                        <a href="" className='hover:text-yellow-400'>About</a>
                    </li>
                    <li>
                        <a href="" className='hover:text-yellow-400'>Skills</a>
                    </li>
                    <li>
                        <a href="" className='hover:text-yellow-400'>Project</a>
                    </li>
                    <li>
                        <a href="" className='hover:text-yellow-400'>Contact</a>
                    </li>
                </ul>
            </nav>
        </div>
    )
}

export default Navbar