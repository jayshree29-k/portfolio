import React from 'react'
import Image from '../assets/doodle_items.png'

const About = () => {
  return (
    <div id='about' className='about'>
        <div className='container flex items-center justify-between gap-10 pt-5 pb-5'>
            <div className='aboutme flex flex-col gap-5 w-1/2'>
                  <h2 className='text-white font-bold text-6xl'>About <span className='text-sky-900'>Me</span></h2>
                  <p className='text-white text-md'>
                    I am a passionate and detail-oriented Web Developer with a strong interest in front-end development.
                    I specialize in creating clean UI designs, smooth user experiences, and responsive layouts using
                    HTML, CSS, JavaScript, and modern frameworks. I enjoy solving real-world problems through technology
                    and continuously improving my skills by building projects. I aim to contribute to innovative teams and
                    develop impactful digital solutions.
                  </p>
            </div>

            <div className='box-2 w-1/2'>
                <img src={Image} alt='about' />
            </div>
        </div>
    </div>
  )
}

export default About
