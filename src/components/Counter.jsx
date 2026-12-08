'use client'

import React, { useState } from 'react'

const Counter = () => {
     const [first, setfirst] = useState(0)
    console.log(`Counter value in couter compnents:${first}`)
  return (
    <div>
        <h3 className='text-5xl'>Counter:{first}</h3>
        <button className='' onClick={()=>setfirst(first+1)}>Increment</button>
    </div>
  )
}

export default Counter