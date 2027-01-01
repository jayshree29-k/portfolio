import React from 'react'

const footer = () => {
  return (
    <div className='footer bg-sky-900 py-20'>
       <div className='flex items-center justify-center gap-10'>
          <img className='w-10' src='https://www.citypng.com/public/uploads/preview/hd-blue-round-shape-contains-white-linkedin-in-symbol-png-7358116965999613swplqirww.png' alt='Linkedin'/>
          <img className='w-10' src='https://toppng.com/uploads/preview/github-logo-png-file-11659780002bmr9y9ordl.png' alt='Github'/>
          <img className='w-10' src='https://www.citypng.com/public/uploads/preview/shopify-bag-icon-symbol-logo-701751695132537nenecmhs0u.png' alt='Shopify'/>
          <img className='w-10' src='https://img.freepik.com/premium-vector/instagram-vector-logo-icon-social-media-logotype_901408-392.jpg?semt=ais_hybrid&w=740&q=80' alt='Instagram'/>
       </div>
       <p className='text-white text-center py-9'>Terms of Service - Privacy Policy</p>
    </div>
  )
}

export default footer
