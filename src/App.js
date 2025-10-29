import React from 'react';
import Header from './components/Header';
import Todoitem from './components/Todoitem';
import Button from './components/Button';
import './style.css';
import CounterComp from './components/CounterComp';
// component 
const App = () =>  {
  return (
    <div className='todo-container'>
      <CounterComp />
      {/* <Todoitem itemName="take a bath"/>
      <Todoitem  itemName="Eat food"/>
      <Todoitem  itemName="sleep on time"/>
      <Todoitem  itemName="play cricket"/>
      <Todoitem  itemName="Meditation"/>
      <Button btn="Add todo"/> */}
    </div>
  )
};

export default App;
