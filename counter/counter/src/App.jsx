import { useState } from 'react'
import { useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

// Counter App

// function App() {
//   const [count, setCount] = useState(1)
//   const [x, setX] = useState(0)

//   const handleClick = () => {
//     setX((prev) => prev + 1);
//   };

//   useEffect(() => {
//     if(x>0 && x%3==0){
//       setCount(prev => prev * 2);
//     }
//   },[x]);
//   return (
//     <>
//       <div className="App">
//         <h1>Counter: {count}</h1>
//         <h1>Clicks: {x}</h1>
//         <button onClick={handleClick}>Increment</button>
//       </div>

//     </>
//   )
// }

// export default App

import Todo from './components/todo';
function App() {
  return (
    <div>
      <Todo />
    </div>
  );
}

export default App;