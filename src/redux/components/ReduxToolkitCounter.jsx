import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from '../slices/counterSlice';

const ReduxToolkitCounter = () => {

    const { count } = useSelector(state => state.counter);
    // console.log('count', count);

    const dispatch = useDispatch();

    return (
        <div>
            <h2>Redux Toolkit Counter</h2>

            <button onClick={() => dispatch(increment())}>Increment</button>
            <button onClick={() => dispatch(decrement())}>Decrement</button>
            <p>{count}</p>
            <button onClick={() => dispatch(reset())}>Reset</button>
        </div>
    )
}

export default ReduxToolkitCounter