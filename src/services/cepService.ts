import axios from 'axios';
import { CepData, CepSchema } from '@/types/cep';

export const cepService = {
  async getCep(cep: string): Promise<CepData> {
    const response = await axios.get(`/api/cep/${cep}`);
    const parsed = CepSchema.safeParse(response.data);

    if (!parsed.success) {
      console.error('Invalid API response format:', parsed.error);
      throw new Error('Invalid data received from server');
    }

    return parsed.data;
  },
};
