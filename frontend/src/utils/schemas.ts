import { z } from "zod";
import i18n from "../i18n";

export const requiredText = z
  .string()
  .trim()
  .min(1, { error: () => i18n.t("validation.required") });
