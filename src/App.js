import React from 'react';

import './App.css';
import Header from './components/header';
import Todo from './components/todo';

function App() {
  let array = [
    {
      sno : 1,
      title : "first",
      desc:"first"

    },
    {
      sno : 2,
      title : "firs",
      desc:"firs"

    },
    {
      sno : 3,
      title : "fir",
      desc:"fir"

    },
  ]

  const del = () =>{
    console.log("hi");
  }
  return (

    <div className="App">
    <Header/>
    <Todo array={array} del={del}/>
    </div>
  );
}

export default App;
