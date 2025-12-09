import React from 'react';
import styles from '@/app/news/news.module.css';

interface NewsFormProps {
  title: string;
  description: string;
  editingId: number | null;
  setTitle: (value: string) => void;
  setDescription: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export default function NewsForm({
  title,
  description,
  editingId,
  setTitle,
  setDescription,
  onSubmit,
  onCancel,
}: NewsFormProps) {
  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <h3>{editingId ? 'Editar Notícia' : 'Nova Notícia'}</h3>

      <div className={styles.inputGroup}>
        <label htmlFor="title" className={styles.label}>
          Título
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={styles.input}
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="description" className={styles.label}>
          Descrição
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={styles.textarea}
          required
        />
      </div>

      <div className={styles.actions}>
        <button type="submit" className={styles.button}>
          {editingId ? 'Atualizar' : 'Criar'}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={onCancel}
            className={`${styles.button} ${styles.delete}`}
            style={{ backgroundColor: '#777' }}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
