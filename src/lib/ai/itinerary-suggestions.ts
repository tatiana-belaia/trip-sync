import type { paths } from "@/generated/api";
import { getApiClient } from "@/lib/api-client";

export type ItinerarySuggestionResponse =
	paths["/api/ai/itinerary-suggestions"]["post"]["responses"][200]["content"]["application/json"];

export async function getItinerarySuggestions(
	destination: string,
): Promise<ItinerarySuggestionResponse> {
	const client = getApiClient();

	const { data, response } = await client.POST(
		"/api/ai/itinerary-suggestions",
		{
			body: {
				destination,
			},
			cache: "no-store",
		},
	);

	if (!response.ok) {
		throw new Error(
			`Failed to fetch itinerary suggestions: ${response.status}`,
		);
	}

	if (!data) {
		throw new Error("Missing itinerary suggestions response");
	}

	return data;
}
