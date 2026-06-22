import { div } from 'framer-motion/client';
import React, { useState } from 'react'

const ThanksU = () => {

    const [isSubmit, setIsSubmit] = useState(false);
  return (
    <div>
        <button 
        onClick={() => setIsSubmit(!isSubmit)}
        className='bg-blue-500 rounded-2xl px-4 py-3'> {isSubmit ? "submited": "Submit"}</button>


        {
            isSubmit && (
                <div className=' w-20 h-30 bg-amber-100 '> <h1 >thank you</h1></div>
            )
        }
    </div>
  )
}

export default ThanksU;