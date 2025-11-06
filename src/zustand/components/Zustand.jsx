import React from 'react'
import useStore from '../store/useStore';
import Posts from './Posts';
import Header from './Header';

const Zustand = () => {

    const { count, increment, decrement } = useStore();

    return (
        <div style={{ textAlign: 'center' }}>
            <h2>Zustand Concept</h2>
            <div>
                <h3>Count: {count}</h3>
                <button onClick={increment}>Increment</button>
                <button onClick={decrement}>Decrement</button>

                <Header />
                <Posts />
            </div>
        </div>
    )
}

export default Zustand