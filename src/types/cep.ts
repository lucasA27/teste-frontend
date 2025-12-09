import { z } from 'zod';

export const CepSchema = z.object({
  cep: z.string(),
  logradouro: z.string(),
  complemento: z.string(),
  bairro: z.string(),
  localidade: z.string(),
  uf: z.string(),
  ibge: z.string(),
  gia: z.string(),
  ddd: z.string(),
  siafi: z.string(),
  erro: z.boolean().optional(), // Optional error flag from backend
});

export type CepData = z.infer<typeof CepSchema>;

export interface CepError {
  message: string;
  code?: number;
}
