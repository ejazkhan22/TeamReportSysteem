import React from 'react'

const CompleteTask = ({data}) => {
  return (
      <div className="flex-shrink-0 h-full w-[300px] bg-yellow-400 rounded-xl py-5 px-2 text-white font-semibold ">
                    <div className='flex justify-between items-center'>
                        <h3 className='bg-red-500 px-3 py-1 text-sm rounded '>{data.category}</h3>
                        <h4 className='text-sm'>{data.date}</h4>
                    </div>
                    <h2 className='mt-5 text-2xl font-semibold'>
                  {data.title}
                    </h2>
                    <p className='text-sm mt-2'>
                     {data.description}
                    </p>
                  <div className ='mt-10 flex  justify-between'> 
                      <button className='bg-indigo-500 py-1 px-2 text-sm '> Completed</button>
                    
                  </div>
                </div>
  )
}

export default CompleteTask