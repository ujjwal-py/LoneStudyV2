import { createContext, useContext, useEffect, useState } from "react"
import Api from "../services/Api"

const UserContext = createContext(null)

function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authChecked, setAuthChecked] = useState(false)

  const refreshUser = async () => {
    try {
      const res = await Api.get('/auth/me')
      setUser(res.data)
    } catch {
      setUser(null)
    } finally {
      setAuthChecked(true)
    }
  }

  useEffect(() => {
    refreshUser()
  }, [])

  const clearUser = () => {
    setUser(null)
  }

  return (
    <UserContext.Provider value={{ user, setUser, authChecked, refreshUser, clearUser }}>
      {children}
    </UserContext.Provider>
  )
}

function useUser() {
  const context = useContext(UserContext)

  if (!context) {
    throw new Error("useUser must be used within a UserProvider")
  }

  return context
}

export { UserContext, UserProvider, useUser }
