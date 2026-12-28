import { z } from "zod";
import { requiredText } from "../../utils/schemas";

export const areaFormSchema = z.object({
  name: requiredText,
});

export type AreaFormValues = z.infer<typeof areaFormSchema>;
