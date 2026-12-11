import { describe, expect, it } from "vitest";
import {
  API_BASE_URL,
  API_ORIGIN,
  buildGoogleAuthUrl,
  resolveApiBaseUrl,
  resolveApiOrigin,
} from "./baseUrl";

describe("API base URL configuration", () => {
  it("uses the production API directly in source", () => {
    expect(API_BASE_URL).toBe("https://apii.unicores.tech/api/v1");
    expect(API_ORIGIN).toBe("https://apii.unicores.tech");
  });

  it("uses the configured localhost backend in development", () => {
    const apiUrl = resolveApiBaseUrl("http://localhost:8080/api/v1");

    expect(apiUrl).toBe("http://localhost:8080/api/v1");
    expect(buildGoogleAuthUrl(apiUrl)).toBe(
      "http://localhost:8080/api/v1/auth/google"
    );
  });

  it("preserves the configured production API without replacing it with a development URL", () => {
    const apiUrl = resolveApiBaseUrl("https://apii.unicores.tech");

    expect(apiUrl).toBe("https://apii.unicores.tech/api/v1");
    expect(buildGoogleAuthUrl(apiUrl)).toBe(
      "https://apii.unicores.tech/api/v1/auth/google"
    );
  });

  it("keeps relative API paths available for same-origin development proxying", () => {
    expect(resolveApiBaseUrl("/api/v1")).toBe("/api/v1");
    expect(resolveApiOrigin("/api/v1")).toBe("");
  });

  it("derives the API origin for legacy Axios calls without duplicating API prefixes", () => {
    expect(resolveApiOrigin("http://localhost:8080/api/v1")).toBe(
      "http://localhost:8080"
    );
    expect(resolveApiOrigin("https://apii.unicores.tech/api/v1")).toBe(
      "https://apii.unicores.tech"
    );
  });
});
