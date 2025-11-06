import React, { useContext } from 'react'
import { UserContext } from './UseContextHook'

const UseContextHookParent = () => {

    const { user } = useContext(UserContext);
    // console.log('user', user);

    return (
        <div>
            UseContextHookParent - {""}
            {user.uName} - {user.age} - {user.email}
        </div>
    )
}

export default UseContextHookParent