import React, { useState } from 'react'

const Statenumber = () => {
 const [countnum,setcountnum] = useState("start")
  
  const updatethenumber = () => { 
     
    setcountnum("stop")
  

    
  }

   


  return (
    <div className='bg-amber-400 h-100 flex justify-center items-center'>
         <div className='bg-white text-black p-10 rounded text-center'>
            <h1>
                Number update
            </h1>

            <h2 className='text-2xl'>
                   {countnum}
            </h2>
            <button className='bg-black w-30 p-1 rounded mt-1 border-0 text-white' onClick={updatethenumber}>update</button>
         </div>
    </div>
  )
}

export default Statenumber