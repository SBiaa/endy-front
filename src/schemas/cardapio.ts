import { z } from "zod";

export const cardapioSchema = z.object({
  cafe: z.string().trim().optional(),
  almoco: z.string().trim().optional(),
  lanche: z.string().trim().optional(),
});
