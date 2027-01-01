import React from 'react'

const Hero = () => {
  return (
    <div className='hero-section h-screen bg-no-repeat bg-cover flex items-center bg-[url(https://www.risefuel.com/hubfs/UX-UI-1.jpeg)]'>
        <div className='container'>
            <div className='flex items-center justify-between'>
                <div className='box1 flex gap-4 flex-col w-md'>
                    <h1 className='text-5xl text-white font-bold leading-normal'>
                      I'm Jayshree
                      <span className='block text-sky-900'> Web developer</span>
                      ,UI/UX Designer
                    </h1>
                    <p className='text-white'>I am a passionate Web Developer dedicated to creating clean, modern, and user-friendly websites. I love turning ideas into real digital experiences using HTML, CSS, JavaScript, and the latest web technologies.</p>
                    <div className='flex items-center gap-2'>
                        <button className='bg-sky-900 text-white py-2 px-4 rounded'> Hire Me</button>
                        <button className='bg-sky-900 text-white py-2 px-4 rounded'> Download CV</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Hero