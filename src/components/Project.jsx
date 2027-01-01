import React from 'react'
import Image from '../assets/doodle_items.png'

const Project = ({ projects }) => {
  return (
    <div id='project' className='project'>
        <div
          className='container bg-cover bg-center bg-no-repeat py-10'
          style={{ backgroundImage: `url(${Image})` }}
        >
            <div className='flex items-center justify-between py-5'>
                <h2 className='text-5xl font-bold text-white'>My recent works</h2>
            </div>

            {/* GRID for Cards */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8'>

              {projects.map((item, index) => (
                <div
                  key={index}
                  className='flex flex-col px-3 py-3 bg-sky-700 rounded-xl border-2 border-sky-900 gap-3'
                >
                    <img
                      className="w-full h-70 object-contain rounded-lg"
                      src={item.Imageurl}
                      alt={item.name}
                    />

                    <h3 className='text-2xl text-white font-bold'>{item.name}</h3>

                    <p className='text-white'>{item.description}</p>

                    <div className='flex items-center gap-2'>
                        <button className='bg-sky-900 text-white py-2 px-4 rounded'>Code</button>
                        <button className='bg-sky-900 text-white py-2 px-4 rounded'>Preview</button>
                    </div>
                </div>
              ))}

            </div>

        </div>
    </div>
  )
}

export default Project
