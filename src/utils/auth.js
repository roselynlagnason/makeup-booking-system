const AUTH_KEY = 'makeup_logged_in_user'

export function getCurrentUser() {
  const data = localStorage.getItem(AUTH_KEY)
  return data ? JSON.parse(data) : null
}

export function saveCurrentUser(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user))
}

export function logoutUser() {
  localStorage.removeItem(AUTH_KEY)
}