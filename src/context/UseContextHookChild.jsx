import React from 'react'
import { UserContext } from './UseContextHook'

const UseContextHookChild = () => {
    return (
        <div>
            <UserContext.Consumer>
                {
                    ({ user }) => {
                        return (
                            <p>UseContextHookChild - {""}
                                {user.uName} - {user.age} - {user.email}</p>
                        )
                    }
                }
            </UserContext.Consumer>
        </div>
    )
}

export default UseContextHookChild