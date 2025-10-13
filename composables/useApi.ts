import type {
  LoginCredentials,
  AuthResponse,
  Product,
  User,
  Cart
} from '~/types'

export const useApi = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase

  const login = async (
    credentials: LoginCredentials
  ): Promise<AuthResponse> => {
    const { data, error } = await useFetch<AuthResponse>(
      `${baseURL}/auth/login`,
      {
        method: 'POST',
        body: credentials
      }
    )

    if (error.value) {
      throw new Error(error.value.message || 'Login failed')
    }

    return data.value as AuthResponse
  }

  const getProducts = async () => {
    const { data, error } = await useFetch<Product[]>(`${baseURL}/products`)

    if (error.value) {
      throw new Error(error.value.message || 'Failed to fetch products')
    }

    return data.value as Product[]
  }

  const getProduct = async (id: number) => {
    const { data, error } = await useFetch<Product>(`${baseURL}/products/${id}`)

    if (error.value) {
      throw new Error(error.value.message || 'Failed to fetch product')
    }

    return data.value as Product
  }

  const createProduct = async (product: Omit<Product, 'id'>) => {
    const { data, error } = await useFetch<Product>(`${baseURL}/products`, {
      method: 'POST',
      body: product
    })

    if (error.value) {
      throw new Error(error.value.message || 'Failed to create product')
    }

    return data.value as Product
  }

  const updateProduct = async (id: number, product: Partial<Product>) => {
    const { data, error } = await useFetch<Product>(
      `${baseURL}/products/${id}`,
      {
        method: 'PUT',
        body: product
      }
    )

    if (error.value) {
      throw new Error(error.value.message || 'Failed to update product')
    }

    return data.value as Product
  }

  const deleteProduct = async (id: number) => {
    const { data, error } = await useFetch<Product>(
      `${baseURL}/products/${id}`,
      {
        method: 'DELETE'
      }
    )

    if (error.value) {
      throw new Error(error.value.message || 'Failed to delete product')
    }

    return data.value as Product
  }

  const getUsers = async () => {
    const { data, error } = await useFetch<User[]>(`${baseURL}/users`)

    if (error.value) {
      throw new Error(error.value.message || 'Failed to fetch users')
    }

    return data.value as User[]
  }

  const getUser = async (id: number) => {
    const { data, error } = await useFetch<User>(`${baseURL}/users/${id}`)

    if (error.value) {
      throw new Error(error.value.message || 'Failed to fetch user')
    }

    return data.value as User
  }

  const createUser = async (user: Omit<User, 'id'>) => {
    const { data, error } = await useFetch<User>(`${baseURL}/users`, {
      method: 'POST',
      body: user
    })

    if (error.value) {
      throw new Error(error.value.message || 'Failed to create user')
    }

    return data.value as User
  }

  const updateUser = async (id: number, user: Partial<User>) => {
    const { data, error } = await useFetch<User>(`${baseURL}/users/${id}`, {
      method: 'PUT',
      body: user
    })

    if (error.value) {
      throw new Error(error.value.message || 'Failed to update user')
    }

    return data.value as User
  }

  const deleteUser = async (id: number) => {
    const { data, error } = await useFetch<User>(`${baseURL}/users/${id}`, {
      method: 'DELETE'
    })

    if (error.value) {
      throw new Error(error.value.message || 'Failed to delete user')
    }

    return data.value as User
  }

  const getCarts = async () => {
    const { data, error } = await useFetch<Cart[]>(`${baseURL}/carts`)

    if (error.value) {
      throw new Error(error.value.message || 'Failed to fetch carts')
    }

    return data.value as Cart[]
  }

  const getCart = async (id: number) => {
    const { data, error } = await useFetch<Cart>(`${baseURL}/carts/${id}`)

    if (error.value) {
      throw new Error(error.value.message || 'Failed to fetch cart')
    }

    return data.value as Cart
  }

  const createCart = async (cart: Omit<Cart, 'id'>) => {
    const { data, error } = await useFetch<Cart>(`${baseURL}/carts`, {
      method: 'POST',
      body: cart
    })

    if (error.value) {
      throw new Error(error.value.message || 'Failed to create cart')
    }

    return data.value as Cart
  }

  const updateCart = async (id: number, cart: Partial<Cart>) => {
    const { data, error } = await useFetch<Cart>(`${baseURL}/carts/${id}`, {
      method: 'PUT',
      body: cart
    })

    if (error.value) {
      throw new Error(error.value.message || 'Failed to update cart')
    }

    return data.value as Cart
  }

  const deleteCart = async (id: number) => {
    const { data, error } = await useFetch<Cart>(`${baseURL}/carts/${id}`, {
      method: 'DELETE'
    })

    if (error.value) {
      throw new Error(error.value.message || 'Failed to delete cart')
    }

    return data.value as Cart
  }

  return {
    login,
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser,
    getCarts,
    getCart,
    createCart,
    updateCart,
    deleteCart
  }
}
