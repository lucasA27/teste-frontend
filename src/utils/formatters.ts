export const cleanCep = (cep: string): string => {
  return cep.replace(/\D/g, '');
};

export const formatCep = (cep: string): string => {
  const cleaned = cleanCep(cep);
  if (cleaned.length === 8) {
    return cleaned.replace(/(\d{5})(\d{3})/, '$1-$2');
  }
  return cep;
};
