'use client';

import { useState } from 'react';
import styles from './cep.module.css';
import { useCep } from '@/hooks/useCep';

export default function CepPage() {
  const [cep, setCep] = useState('');
  const { data, loading, error, fetchCep } = useCep();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetchCep(cep);
  };

  const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 5) {
      value = value.replace(/^(\d{5})(\d)/, '$1-$2');
    }
    setCep(value);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Busca de CEP</h1>

      <form onSubmit={handleSearch} className={styles.form}>
        <div className={styles.inputGroup}>
          <label htmlFor="cep" className={styles.label}>
            CEP
          </label>
          <input
            type="text"
            id="cep"
            value={cep}
            onChange={handleCepChange}
            placeholder="Digite o CEP (ex: 12345-678)"
            className={styles.input}
            maxLength={9}
          />
        </div>

        <button type="submit" className={styles.button} disabled={loading}>
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {error && <div className={styles.error}>{error}</div>}

      {data && (
        <div className={styles.result}>
          <div className={styles.resultItem}>
            <span className={styles.resultLabel}>CEP:</span> {data.cep}
          </div>
          <div className={styles.resultItem}>
            <span className={styles.resultLabel}>Logradouro:</span>{' '}
            {data.logradouro}
          </div>
          {data.complemento && (
            <div className={styles.resultItem}>
              <span className={styles.resultLabel}>Complemento:</span>{' '}
              {data.complemento}
            </div>
          )}
          <div className={styles.resultItem}>
            <span className={styles.resultLabel}>Bairro:</span> {data.bairro}
          </div>
          <div className={styles.resultItem}>
            <span className={styles.resultLabel}>Localidade:</span>{' '}
            {data.localidade}
          </div>
          <div className={styles.resultItem}>
            <span className={styles.resultLabel}>UF:</span> {data.uf}
          </div>
          <div className={styles.resultItem}>
            <span className={styles.resultLabel}>DDD:</span> {data.ddd}
          </div>
        </div>
      )}
    </div>
  );
}
