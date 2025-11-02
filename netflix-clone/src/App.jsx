import './App.css'
import { useState, useEffect} from 'react'
function App() {
  const [count, setCount] = useState(0);
  function buttonAction(){
    console.log("Button Clicked");
    setCount(count+1);
  }
  useEffect(()=>{
    localStorage.setItem("count", count);
  },[count]);
  return (
    <>
      <h1>Netflix Clone</h1>
      <button onClick={()=>buttonAction()}>Click</button>
      <p>Button Clicked {localStorage.getItem("count")} times</p>
    </>
  )
}

export default App
