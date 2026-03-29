import React, { useState } from 'react'

function App() {

    const [value, setValue]= useState(0);
    const handleClick = ()=> {
        setValue(value+1);
    };
  return (
    <div clasName="min-h-screen flex justify-center items-center big-grat-200">
        <section className='border p-2 flex flex-col bg white'>
            <input value={value} className="text-center" readOnly/>
            <button onClick className="border p-2 big-blue"> Click Me</button>
        </section>
    </div>
  )
}

export default App