import orchestrator from "tests/orchestrator";

beforeAll(async () => {
  await orchestrator.waitForAll();
  await orchestrator.clearDatabase();
});

describe("GET /api/v1/migrations", () => {
  describe("anonymous user", () => {
    test("retrieving pending migrations", async () => {
      const response = await fetch("http://localhost:3000/api/v1/migrations");
      expect(response.status).toBe(200);

      const responseBody = await response.json();

      expect(Array.isArray(responseBody)).toBe(true);
      expect(responseBody.length).toBeGreaterThan(0);
    });
  });
});
