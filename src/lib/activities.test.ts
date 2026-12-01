import { afterEach, expect, test, vi } from "vitest";

import { createActivity } from "./activities";

afterEach(() => {
	vi.unstubAllGlobals();
	vi.unstubAllEnvs();
});

test("createActivity returns the created activity", async () => {
	const expectedActivity = {
		id: "b9a9e2b1-e450-407b-be43-3a4c6577d1fb",
		title: "Visit Tokyo",
		dayNumber: 1,
		position: 0,
	};

	vi.stubEnv("TRIPS_API_BASE_URL", "http://localhost:3001");

	const fetchMock = vi.fn().mockResolvedValue(
		new Response(JSON.stringify(expectedActivity), {
			status: 201,
			headers: {
				"Content-Type": "application/json",
			},
		}),
	);

	vi.stubGlobal("fetch", fetchMock);

	const tripId = "550e8400-e29b-41d4-a716-446655440000";

	const input = {
		title: "Visit Tokyo",
		dayNumber: 1,
		position: 0,
	};

	const result = await createActivity(tripId, input);

	expect(result).toEqual(expectedActivity);
	expect(fetchMock).toHaveBeenCalledTimes(1);

	const [request] = fetchMock.mock.calls[0];

	expect(request).toBeInstanceOf(Request);

	expect(request.url).toBe(
		`http://localhost:3001/api/trips/${tripId}/activities`,
	);

	expect(request.method).toBe("POST");

	expect(await request.clone().json()).toEqual(input);
});

test("createActivity throws when trip does not exist", async () => {
	vi.stubEnv("TRIPS_API_BASE_URL", "http://localhost:3001");

	const fetchMock = vi.fn().mockResolvedValue(
		new Response(JSON.stringify({ message: "Trip not found" }), {
			status: 404,
			headers: {
				"Content-Type": "application/json",
			},
		}),
	);

	vi.stubGlobal("fetch", fetchMock);

	const tripId = "550e8400-e29b-41d4-a716-446655440000";

	const input = {
		title: "Visit Tokyo",
		dayNumber: 1,
		position: 0,
	};

	await expect(createActivity(tripId, input)).rejects.toThrow("Trip not found");
});
