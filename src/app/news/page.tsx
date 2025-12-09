'use client';

import { useState, useEffect, Suspense, lazy, useCallback } from 'react';
import { News, NewsFilter } from '@/types/news';
import { newsService } from '@/services/newsService';
import styles from './news.module.css';
import paginationStyles from './pagination.module.css';

// Lazy load components for Code Splitting
const NewsForm = lazy(() => import('@/components/news/NewsForm'));
const NewsList = lazy(() => import('@/components/news/NewsList'));

export default function NewsPage() {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeSearch, setActiveSearch] = useState('');

  // Pagination & Sorting state
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [sort, setSort] = useState('createdAt');
  const [order, setOrder] = useState<'ASC' | 'DESC'>('DESC');

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchNews = useCallback(async () => {
    setLoading(true);
    try {
      const filter: NewsFilter = {
        title: activeSearch,
        page,
        limit,
        sort,
        order,
      };
      const response = await newsService.findAll(filter);
      setNews(response.data);
      setTotal(response.total);
    } catch (error) {
      console.error('Failed to fetch news', error);
      alert('Erro ao carregar notícias');
    } finally {
      setLoading(false);
    }
  }, [activeSearch, page, limit, sort, order]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setActiveSearch(search);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingId) {
        await newsService.update(editingId, { title, description });
        setEditingId(null);
      } else {
        await newsService.create({ title, description });
      }

      setTitle('');
      setDescription('');
      fetchNews();
    } catch (error) {
      console.error('Failed to save news', error);
      alert('Erro ao salvar notícia');
    }
  };

  const handleEdit = (item: News) => {
    setEditingId(item.id);
    setTitle(item.title);
    setDescription(item.description);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir esta notícia?')) return;

    try {
      await newsService.remove(id);
      fetchNews();
    } catch (error) {
      console.error('Failed to delete news', error);
      alert('Erro ao excluir notícia');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Gerenciamento de Notícias</h1>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className={styles.searchBar}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar notícias..."
          className={styles.searchInput}
        />
        <button type="submit" className={styles.button}>
          Buscar
        </button>
      </form>

      {/* Pagination & Sorting Controls */}
      <div className={paginationStyles.paginationControls}>
        <div className={paginationStyles.filters}>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className={paginationStyles.select}
          >
            <option value="createdAt">Data de Criação</option>
            <option value="title">Título</option>
            <option value="description">Descrição</option>
          </select>

          <select
            value={order}
            onChange={(e) => setOrder(e.target.value as 'ASC' | 'DESC')}
            className={paginationStyles.select}
          >
            <option value="DESC">Decrescente</option>
            <option value="ASC">Crescente</option>
          </select>

          <select
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(1);
            }}
            className={paginationStyles.select}
          >
            <option value={5}>5 por página</option>
            <option value={10}>10 por página</option>
            <option value={20}>20 por página</option>
          </select>
        </div>

        <div className={paginationStyles.pagination}>
          <span className={paginationStyles.pageInfo}>
            Página {page} de {totalPages || 1}
          </span>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className={paginationStyles.pageButton}
          >
            Anterior
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
            className={paginationStyles.pageButton}
          >
            Próxima
          </button>
        </div>
      </div>

      {/* Lazy Loaded Components */}
      <Suspense fallback={<p>Carregando formulário...</p>}>
        <NewsForm
          title={title}
          description={description}
          editingId={editingId}
          setTitle={setTitle}
          setDescription={setDescription}
          onSubmit={handleSubmit}
          onCancel={handleCancelEdit}
        />
      </Suspense>

      <Suspense fallback={<p>Carregando lista...</p>}>
        {loading ? (
          <p>Carregando dados...</p>
        ) : (
          <NewsList news={news} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </Suspense>
    </div>
  );
}
