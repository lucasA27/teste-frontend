import axios from 'axios';
import {
  News,
  CreateNewsDto,
  UpdateNewsDto,
  NewsFilter,
  PaginatedResponse,
} from '@/types/news';

const API_URL = '/api/news';

export const newsService = {
  async findAll(filter?: NewsFilter): Promise<PaginatedResponse<News>> {
    const params = filter || {};
    const response = await axios.get(API_URL, { params });

    if (response.data && Array.isArray(response.data.data)) {
      return response.data;
    }

    if (Array.isArray(response.data)) {
      return {
        data: response.data,
        total: response.data.length,
        page: 1,
        limit: response.data.length,
      };
    }

    return { data: [], total: 0, page: 1, limit: 10 };
  },

  async findOne(id: number): Promise<News> {
    const response = await axios.get<News>(`${API_URL}/${id}`);
    return response.data;
  },

  async create(data: CreateNewsDto): Promise<News> {
    const response = await axios.post<News>(API_URL, data);
    return response.data;
  },

  async update(id: number, data: UpdateNewsDto): Promise<News> {
    const response = await axios.patch<News>(`${API_URL}/${id}`, data);
    return response.data;
  },

  async remove(id: number): Promise<void> {
    await axios.delete(`${API_URL}/${id}`);
  },
};
