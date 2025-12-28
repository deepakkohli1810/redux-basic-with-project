import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { decrement, decrementbyAmount, increasebyAmount, increasebyAmountOnly, increment } from './redux/features/couterslice';

const App = () => {

  const dispatch = useDispatch();  // to dispatch actions, means go and perform some operations
  const count = useSelector((state) => state.counter.count); // to get the current value of the state from the store

  const [num, setNum] = useState(5)
  return (
    <div>
    <h1>
      {count}
    </h1>
    <button onClick={()=>{
     dispatch(increment())
    }}>Increment</button>
    <button onClick={()=>{
     dispatch(decrement())
    }}>Decrement</button>
        
     <input type="text" onChange={(e)=>{
     setNum(e.target.value);
     }} /> 
     <button onClick={()=>{
      dispatch(increasebyAmountOnly(Number(num)))
     }}>
      Increase by any amount 
      </button>  
    <button onClick={()=>{
      dispatch(increasebyAmount())
    }}>
      Increase by 5
    </button>

   <button onClick={()=>{
    dispatch(decrementbyAmount())
   }}>
      Decrease by 5
   </button>
    </div>
  )
}

export default App ;
 