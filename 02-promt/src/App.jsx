import React from 'react'
import card from './components/card'
const App = () => {
  return (
    <div className='parent'>
      <div className="card">
        <img src="https://images.unsplash.com/photo-1574539602047-548bf9557352?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGdpcmwlMjBob3R8ZW58MHx8MHx8fDA%3D" alt="" />
        <h1>Misses Ranjana Verma ji </h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, repudiandae.</p>
        <button>View profile</button>
      </div>
      <card/>
    </div>
  )
}

export default App
