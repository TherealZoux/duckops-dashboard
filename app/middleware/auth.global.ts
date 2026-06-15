export default defineNuxtRouteMiddleware((to) => {
  const publicRoutes = ['/auth/sign-in', '/auth/sign-up', '/boarding/getStarting', '/boarding/setup']
  if (publicRoutes.includes(to.path)) return

  const token = localStorage.getItem('token')
  if (!token) {
    return navigateTo('/auth/sign-in')
  }
})
