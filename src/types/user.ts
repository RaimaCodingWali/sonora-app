export interface User {
  name: string
  email: string
}

export interface AuthCredentials {
  email: string
  password: string
  name?: string
}
