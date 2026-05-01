import React from 'react';
import {useState} from 'react';
import Home from '../src/pages/Home';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
const [state,setState]=useState(" ");
const App = () => {
  return (
    <div>
     <p>{state}</p>

<button onClick={() => setState("button 1 is clicked")}>b1</button>
<button onClick={() => setState("button 2 is clicked")}>b2</button>
<button onClick={() => setState("button 3 is clicked")}>b3</button>
    </div>
  );
}

export default App;
