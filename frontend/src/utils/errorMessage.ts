import { ApiError } from "../api";

export function errorMessageKey(error: unknown) {
  if (error instanceof ApiError) {
    switch (error.code) {
      case "badRequest":
        return "errors.badRequest";
      case "unsupportedVersion":
        return "errors.unsupportedVersion";
      case "payloadTooLarge":
        return "errors.payloadTooLarge";
    }
  }
  return "errors.unknown";
}
