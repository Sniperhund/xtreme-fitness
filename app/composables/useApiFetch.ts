import type { UseFetchOptions } from "#app"

export function useApiFetch<DataT = any, ErrorT = any>(
	url: string | Request | Ref<string | Request> | (() => string | Request),
	options: UseFetchOptions<DataT> = {},
) {
	const config = useRuntimeConfig()

	return useFetch<DataT, ErrorT>(url, {
		baseURL: config.public.apiBase as string,
		...(options as any),
	})
}
