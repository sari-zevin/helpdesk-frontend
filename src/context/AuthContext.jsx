import { createContext, useState, useContext, useEffect } from 'react';
const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(null)
    const [isAuthenticated, setIsAuthenticated] = useState(false)

    const login = async (email, password) => {
        try {
            console.log('מנסה להתחבר עם:', { email, password }); 
            const response = await fetch('http://localhost:4000/auth/login', {
                method: 'Post',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            })
            console.log('תשובת שרת:', response.status);
            if (!response.ok) {
                throw new Error('התחברות נכשלה')
            }

            const data = await response.json();
            setUser(data.user)
            setToken(data.token)
            setIsAuthenticated(true)

            localStorage.setItem('user', JSON.stringify(data.user))
            localStorage.setItem('token', data.token)
            return { success: true }

        }
        catch (error) {
            console.log(error, 'שגיאה בהתחברות')
            return { success: false, error: error.message }
        }
    }


    const logout = () => {
        setUser(null)
        setToken(null)
        setIsAuthenticated(false)

        localStorage.removeItem('user')
        localStorage.removeItem('token')
    }

    const checkAuth = () => {
        const savedToken = localStorage.getItem('token')
        const savedUser = localStorage.getItem('user')

        if (savedToken && savedUser) {
            setUser(JSON.parse(savedUser))
            setToken(savedToken)
            setIsAuthenticated(true)
        }
    }

    useEffect(() => {
        checkAuth()
    }, [])
    return <>
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    </>
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }
    return context
}