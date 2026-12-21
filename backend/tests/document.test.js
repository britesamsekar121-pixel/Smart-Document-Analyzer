import request from "supertest";
import app from "../app.js";

describe("Health & Home Endpoints", () => {
  it("GET /health should return 200 with success true", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it("GET / should return backend running message", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it("GET /api/documents without auth should return 401", async () => {
    const res = await request(app).get("/api/documents");
    expect(res.statusCode).toBe(401);
  });
});
