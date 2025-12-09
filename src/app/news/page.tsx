'use client';

import { useState, useEffect, Suspense, lazy, useCallback } from 'react';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';
import { News, NewsFilter } from '@/types/news';
import { newsService } from '@/services/newsService';
import { authService } from '@/services/authService';
import styles from './news.module.css';
import paginationStyles from './pagination.module.css';

const NewsForm = lazy(() => import('@/components/news/NewsForm'));
const NewsList = lazy(() => import('@/components/news/NewsList'));

function NewsContent() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const page = Number(searchParams.get('page')) || 1;
  const limit = Number(searchParams.get('limit')) || 10;
  const sort = searchParams.get('sort') || 'createdAt';
  const order = (searchParams.get('order') as 'ASC' | 'DESC') || 'DESC';
  const searchParam = searchParams.get('search') || '';

  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  const [searchTerm, setSearchTerm] = useState(searchParam);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    setSearchTerm(searchParam);
  }, [searchParam]);

  const fetchNews = useCallback(async () => {
    setLoading(true);
    try {
      const filter: NewsFilter = {
        title: searchParam,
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
  }, [searchParam, page, limit, sort, order]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  const updateUrlParams = (key: string, value: string | number) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, String(value));
    } else {
      params.delete(key);
    }
    replace(`${pathname}?${params.toString()}`);
  };

  const debouncedSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1');
    if (term) {
      params.set('search', term);
    } else {
      params.delete('search');
    }
    replace(`${pathname}?${params.toString()}`);
  }, 500);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    debouncedSearch(value);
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
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
        }}
      >
        <h1 className={styles.title} style={{ margin: 0 }}>
          Gerenciamento de Notícias
        </h1>
        <button
          onClick={() => authService.logout()}
          className={styles.button}
          style={{ backgroundColor: '#dc2626', width: 'auto' }}
        >
          Sair
        </button>
      </div>

      <div className={styles.searchBar}>
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Buscar notícias..."
          className={styles.searchInput}
        />
      </div>

      <div className={paginationStyles.paginationControls}>
        <div className={paginationStyles.filters}>
          <select
            value={sort}
            onChange={(e) => updateUrlParams('sort', e.target.value)}
            className={paginationStyles.select}
          >
            <option value="createdAt">Data de Criação</option>
            <option value="title">Título</option>
            <option value="description">Descrição</option>
          </select>

          <select
            value={order}
            onChange={(e) => updateUrlParams('order', e.target.value)}
            className={paginationStyles.select}
          >
            <option value="DESC">Decrescente</option>
            <option value="ASC">Crescente</option>
          </select>

          <select
            value={limit}
            onChange={(e) => {
              updateUrlParams('limit', e.target.value);
              updateUrlParams('page', 1);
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
            onClick={() => updateUrlParams('page', Math.max(1, page - 1))}
            disabled={page === 1}
            className={paginationStyles.pageButton}
          >
            Anterior
          </button>
          <button
            onClick={() =>
              updateUrlParams('page', Math.min(totalPages, page + 1))
            }
            disabled={page >= totalPages}
            className={paginationStyles.pageButton}
          >
            Próxima
          </button>
        </div>
      </div>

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

export default function NewsPage() {
  return (
    <Suspense fallback={<p>Carregando...</p>}>
      <NewsContent />
    </Suspense>
  );
}
