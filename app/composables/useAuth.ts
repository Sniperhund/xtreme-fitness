import { jwtDecode } from "jwt-decode"

export const useAuth = () => {
	const token = useCookie<string | null>("xtremeFitnessToken", {
		maxAge: 60 * 60 * 24 * 7, // 7 days
		sameSite: "lax",
	})

	const user = useState<any | null>("user", () => null)

	onMounted(() => fetchUser())

	const fetchUser = () => {
		if (!token.value) {
			user.value = null
			return
		}

		user.value = jwtDecode(token.value)
	}

	const signin = async (email: string, password: string) => {
		try {
			// Why the fuck does this return 200 for an error?
			const res = await cfetch("/auth/signin", {
				method: "POST",
				data: {
					email,
					password,
				},
			})

			if (res.data.status == "error") throw new Error("")

			token.value = res.data.data.token
			fetchUser()
		} catch {
			throw new Error("Failed to sign in")
		}
	}

	const signout = () => {
		token.value = null
		user.value = null
	}

	return {
		token,
		user,
		fetchUser,
		signin,
		signout,
	}
}
