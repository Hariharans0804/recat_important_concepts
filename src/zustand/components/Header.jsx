import React from 'react'
import useStore from '../store/useStore';

const Header = () => {

    const { decrement } = useStore();
    return (
        <div>
            <button onClick={decrement}>Decrement</button>
        </div>
    )
}

export default Header