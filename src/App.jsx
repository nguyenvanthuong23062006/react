import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      xin chaof 
      <br></br>
      <button onClick={() =>{
        setCount((count)=>count +1);
      }}>Nhan vao day</button>
      <h1>{count}</h1>
    </>
  )
}

export default App
