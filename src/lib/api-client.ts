import createClient from "openapi-fetch";

import type { paths } from "@/generated/api";

export function getApiClient() {
	const baseUrl = process.env.TRIPS_API_BASE_URL;

	if (!baseUrl) {
		throw new Error("Missing TRIPS_API_BASE_URL");
	}

	return createClient<paths>({
		baseUrl,
	});
}
