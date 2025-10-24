export default defineNuxtRouteMiddleware((to, from) => {
	const auth = useAuth()

	if (to.path == "/signin" && auth.token.value) return navigateTo("/my-page")
})
