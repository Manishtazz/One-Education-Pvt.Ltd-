import React from 'react'
import Studydata from '../data/Studydata'

const StudyComponent = () => {
  return (
   <>
   {Studydata.map( (data) =>(
        <div className='flex  gap-4 '>
            <div className='bg-[#bfdfbb] lg:w-14 lg:h-12 w-12 h-10 text-white rounded-lg flex items-center justify-center'>
                {data.icon }
            </div>
            <div className='flex flex-col gap-2'>
           <h1>{data.title}</h1>
            <p>{data.text}</p>
            </div>
           
        </div>
   ))}
   </>
  )
}

export default StudyComponent;