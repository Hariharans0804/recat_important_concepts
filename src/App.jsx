import React from 'react'
import './App.css'
import Zustand from './zustand/components/Zustand'
import UseReducerHook from './hooks/UseReducerHook'
import UseContextHook from './context/UseContextHook'
import ReduxToolkitCounter from './redux/components/ReduxToolkitCounter'

const App = () => {

  let arr = [1, 2, 3, 4, 5];

  console.log(arr.push(6));
  console.log(arr.pop());
  console.log(arr.shift());
  console.log(arr.unshift(0));
  console.log(arr.concat([6, 7]));
  console.log(arr.slice(1, 3));
  console.log(arr.splice(1, 2));
  console.log(arr.reverse());
  console.log(arr.sort());
  console.log(arr.indexOf(4));
  console.log(arr.includes(3));
  console.log(arr.find(x => x > 3));
  console.log(arr.filter(x => x > 3));
  console.log(arr.map(x => x * 2));
  console.log(arr.reduce((sum, x) => sum + x, 0));
  console.log(arr.join('-'));
  console.log(arr.every(x => x > 2));
  console.log(arr.some(x => x > 4));
  console.log(arr.findIndex(x => x > 4));
  console.log(arr.fill(9));
  console.log(arr.copyWithin(0, 1));
  console.log(arr.flatMap(x => [x, x * 2]));
  console.log(arr.entries());
  console.log(arr.keys());
  console.log(arr.values());
  console.log(arr.at(1));


  console.log('arr', arr);



  return (
    <>
      <Zustand />
      <UseReducerHook />
      <UseContextHook />
      <ReduxToolkitCounter />
    </>
  )
}

export default App