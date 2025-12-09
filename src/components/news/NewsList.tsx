import React from 'react';
import { News } from '@/types/news';
import styles from '@/app/news/news.module.css';

interface NewsListProps {
  news: News[];
  onEdit: (item: News) => void;
  onDelete: (id: number) => void;
}

export default function NewsList({ news, onEdit, onDelete }: NewsListProps) {
  if (news.length === 0) {
    return <p>Nenhuma notícia encontrada.</p>;
  }

  return (
    <div className={styles.newsList}>
      {news.map((item) => (
        <div key={item.id} className={styles.newsItem}>
          <h2 className={styles.newsTitle}>{item.title}</h2>
          <p className={styles.newsDescription}>{item.description}</p>
          <div className={styles.actions}>
            <button
              onClick={() => onEdit(item)}
              className={`${styles.button} ${styles.edit}`}
            >
              Editar
            </button>
            <button
              onClick={() => onDelete(item.id)}
              className={`${styles.button} ${styles.delete}`}
            >
              Excluir
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
