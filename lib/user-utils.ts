export interface User {
  email: string
  username: string
  avatar: string
  role: "user" | "admin"
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const userData = localStorage.getItem("mlm_user")
  return userData ? JSON.parse(userData) : null
}

export function isAdmin(): boolean {
  const user = getCurrentUser()
  return user?.role === "admin"
}

export function isUser(): boolean {
  const user = getCurrentUser()
  return user?.role === "user"
}

export function logout(): void {
  localStorage.removeItem("mlm_user")
}
