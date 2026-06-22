import React from 'react'
import ContactData from '../data/ContactData'
const ContactCard = () => {
  return (
   <>
   {ContactData.map( (data) => (
    <div className='bg-white rounded-3xl h-auto w-auto flex flex-col justify-center items-center text-center lg:p-10 p-4 gap-2'>

        <div className={`flex items-center justify-center rounded-2xl  px-3 py-2  ${data.bg} ${data.color}`}>
            {data.icon}
        </div>
        <h1 className='font-medium lg:text-2xl text-xl '>{data.title}</h1>
        <p className='text-gray-600 lg:text-xl text-xs'>{data.text}</p>
        <h2 className='font-medium lg:text-xl text-xs'>{data.value}</h2>
    </div>
   ))}
   </>
  )
}

export default ContactCard;