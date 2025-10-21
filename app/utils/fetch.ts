import axios, { type AxiosRequestConfig, type AxiosResponse } from "axios"
import defu from "defu"

export const cfetch = async (
	url: string,
	options: AxiosRequestConfig = {},
	authorize: boolean = true
): Promise<AxiosResponse> => {
	const baseUrl =
		import.meta.env.VITE_PUBLIC_BACKEND || "http://localhost:3042"

	const defaults: AxiosRequestConfig = {
		baseURL: baseUrl,
	}

	if (authorize) {
		let token: string | undefined

		// if (isServer) token = await getServerToken()
		// else token = getClientToken()

		if (token) defaults.headers = { Authorization: `Bearer ${token}` }
	}

	const config: AxiosRequestConfig = defu(options, defaults)

	return await axios(url, config)
}
