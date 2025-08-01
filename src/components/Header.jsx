import React from 'react'

function Header() {
  return (
    <div>
      <header className="bg-white py-4 px-6 shadow-md sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-indigo-600">Portfolio</h1>
        </div>
      </header>
    </div>
  )
}

export default Header