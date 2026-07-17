import type { z } from "zod";
import type { studentLeadSchema, tutorApplicationSchema } from "@/lib/validation";

export type StudentLeadInput = z.infer<typeof studentLeadSchema>;
export type TutorApplicationInput = z.infer<typeof tutorApplicationSchema>;
