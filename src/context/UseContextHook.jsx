import React, { createContext, useState } from 'react'
import UseContextHookParent from './UseContextHookParent';
import UseContextHookChild from './UseContextHookChild';

export const UserContext = createContext();

const UseContextHook = () => {

    const [user, setUser] = useState({ uName: "Vishwa", age: 24, email: "vishwa@gmail.com" });

    return (
        <UserContext.Provider value={{ user }}>
            <h2>UseContextHook</h2>
            <UseContextHookParent />
            <UseContextHookChild />
        </UserContext.Provider>
    )
}

export default UseContextHook