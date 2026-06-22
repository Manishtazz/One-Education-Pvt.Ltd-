import React from 'react'
import SupportData from '../data/SupportServiceData'

const SupportServiceCard = () => {
  return (
    <>
    {SupportData.map ( ({ title, description, image}) => (
         <div className="rounded-xl border bg-gray-50 shadow-md overflow-hidden hover:shadow-lg transition duration-300">
      
      {/* Image */}
      <div className="w-full h-62 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <h2 className="text-lg font-semibold text-gray-800">
          {title}
        </h2>

        <p className="text-sm text-gray-500 line-clamp-2">
          {description}
        </p>

        <a
          
          className="text-[#44b037] font-medium flex items-center gap-1 hover:gap-2 transition-all"
        >
          View Details →
        </a>
      </div>
    </div>
    ))}
    </>
  )
}

export default SupportServiceCard