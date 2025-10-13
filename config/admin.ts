export const ADMIN_USERNAMES = [
  'johnd'
  // Add more admin usernames here as needed
  // 'admin',
  // 'superuser',
]

/**
 * Check if a username is an admin
 * @param username - The username to check
 * @returns true if the user is an admin
 */
export const isAdminUsername = (username: string): boolean => {
  return ADMIN_USERNAMES.includes(username.toLowerCase())
}
