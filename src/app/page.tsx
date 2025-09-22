import React from 'react'

const page = () => {
  return (
    <div>
       <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-5xl font-bold mb-4">Welcome to My Website</h1>
        <p className="mb-6">Built with Next.js 15 and Tailwind CSS</p>
        <img src="/shari.jpg" alt="hero" className="mx-auto w-48 h-48 rounded-2xl shadow-lg hover:rotate-6 transition-transform" />
      </div>
    </div>
    </div>
  )
}

export default page
