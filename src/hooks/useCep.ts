import { useState } from 'react';
import { CepData } from '@/types/cep';
import { cepService } from '@/services/cepService';
import { cleanCep } from '@/utils/formatters';
import axios from 'axios';

export const useCep = () => {
  const [data, setData] = useState<CepData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchCep = async (cep: string) => {
    setError('');
    setData(null);

    const cleanedCep = cleanCep(cep);
    if (cleanedCep.length !== 8) {
      setError('Por favor, insira um CEP válido com 8 dígitos.');
      return;
    }

    setLoading(true);

    try {
      const result = await cepService.getCep(cleanedCep);
      setData(result);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 404) {
          setError('CEP não encontrado.');
        } else {
          setError('Erro ao buscar o CEP. Tente novamente mais tarde.');
        }
      } else {
        setError('Ocorreu um erro inesperado.');
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    loading,
    error,
    fetchCep,
  };
};
