import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './counter';
import Batsman from './batsman'; 

function App() {
  function handleClick(){
    alert('i am clicked');
  }
  const handleClick3=()=>{
    alert('clicke me3');
  }
  const handleAdd5=(num)=>{
    const newNumber=num + 5;
    alert(newNumber);
  }

  return (
    <>
      
      <h3>Vite + React</h3>
      <Batsman></Batsman>
      <Counter></Counter>
      {/* <button onClick={}>Click Me</button> */}
      <button onClick={handleClick}>Click Me</button>
      <button onClick={function handleClick2(){
        alert('clicked me 2')
      }}>Click Me2</button>
      <button onClick={handleClick3}> click me 3</button>
      <button onClick={handleClick3}> click me 3</button>
      <button onClick={()=>alert('clicked by me')}> click me 4</button>
      <button onClick={()=>{handleAdd5(10)}}>Click add 5</button>
     
    </>
  )
}

export default App
