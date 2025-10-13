export interface User {
  id: number
  username: string
  email: string
  password?: string
}

export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating?: {
    rate: number
    count: number
  }
}

export interface CartItem {
  productId: number
  quantity: number
}

export interface Cart {
  id: number
  userId: number
  products: Product[]
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface AuthResponse {
  token: string
}

export interface AuthUser {
  id: number
  username: string
  email: string
  token: string
  role: 'admin' | 'user'
}
