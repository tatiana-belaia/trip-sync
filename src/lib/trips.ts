import { cache } from "react";
import * as z from "zod";

import type { Trip, TripDetail } from "@/contracts/trip";
import { getApiClient } from "@/lib/api-client";
import { tripDetailSchema, tripSchema } from "@/schemas/trip";

export const getTrip = cache(
	async (tripId: string): Promise<TripDetail | undefined> => {
		const client = getApiClient();

		const { data, response } = await client.GET("/api/trips/{id}", {
			params: {
				path: {
					id: tripId,
				},
			},
			cache: "no-store",
		});

		if (response.status === 404) {
			return undefined;
		}

		if (!response.ok) {
			throw new Error(`Failed to fetch trip: ${response.status}`);
		}

		return tripDetailSchema.parse(data);
	},
);

export const getTrips = async (): Promise<Trip[]> => {
	const client = getApiClient();

	const { data, response } = await client.GET("/api/trips", {
		cache: "no-store",
	});

	if (!response.ok) {
		throw new Error(`Failed to fetch trips: ${response.status}`);
	}

	return z.array(tripSchema).parse(data);
};
