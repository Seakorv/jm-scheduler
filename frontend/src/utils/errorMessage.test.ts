// Claude generated tests
import fi from "@shared/i18n/fi.json";
import { describe, expect, it } from "vitest";
import { ApiError } from "../api";
import { errorMessageKey } from "./errorMessage";

describe("errorMessageKey", () => {
  it.each([
    ["badRequest", "errors.badRequest"],
    ["unsupportedVersion", "errors.unsupportedVersion"],
    ["payloadTooLarge", "errors.payloadTooLarge"],
  ])("maps ApiError code %s to %s", (code, key) => {
    expect(errorMessageKey(new ApiError(code, "server message"))).toBe(key);
  });

  it("maps an ApiError with an unknown code to errors.unknown", () => {
    expect(errorMessageKey(new ApiError("internal", "boom"))).toBe(
      "errors.unknown",
    );
  });

  it.each([
    ["a plain Error", new Error("boom")],
    ["a network failure", new TypeError("Failed to fetch")],
    ["a thrown string", "boom"],
    ["null", null],
    ["undefined", undefined],
  ])("maps %s to errors.unknown", (_label, error) => {
    expect(errorMessageKey(error)).toBe("errors.unknown");
  });

  it("only returns keys that exist in fi.json", () => {
    const errors = [
      new ApiError("badRequest", ""),
      new ApiError("unsupportedVersion", ""),
      new ApiError("payloadTooLarge", ""),
      new Error(),
    ];

    const knownKeys = Object.keys(fi.errors).map((name) => `errors.${name}`);

    for (const error of errors) {
      expect(knownKeys).toContain(errorMessageKey(error));
    }
  });
});
