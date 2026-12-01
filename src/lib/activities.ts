import { getApiClient } from "@/lib/api-client";

type CreateActivityInput = {
	title: string;
	dayNumber: number;
	position: number;
};

export async function createActivity(
	tripId: string,
	input: CreateActivityInput,
) {
	const client = getApiClient();

	const { data, error, response } = await client.POST(
		"/api/trips/{id}/activities",
		{
			params: {
				path: {
					id: tripId,
				},
			},
			body: input,
		},
	);

	if (!response.ok) {
		throw new Error(
			error?.message ?? `Failed to create an activity: ${response.status}`,
		);
	}

	return data;
}
