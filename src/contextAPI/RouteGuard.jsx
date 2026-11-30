
import React, { useEffect, useState, createContext } from 'react'

export const routeGuardContext = createContext()

function RouteGuard({ children }) {

    const [role, setRole] = useState("")
    const [authorisedUser, setauthorisedUser] = useState(false)

    useEffect(() => {
        if (sessionStorage.getItem("token") && sessionStorage.getItem("user")) {
            const user = JSON.parse(sessionStorage.getItem("user"))
            setRole(user.role)
            setauthorisedUser(true)
        }
    }, [role,authorisedUser])

    return (
        <routeGuardContext.Provider value={{ role, setRole, authorisedUser, setauthorisedUser }}>
            {children}
        </routeGuardContext.Provider>
    )
}

export default RouteGuard
