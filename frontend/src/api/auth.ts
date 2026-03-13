import api from './client';
import type { LoginDto, TokenDto } from '../types';

export const authApi = {
  login: (dto: LoginDto) => api.post<TokenDto>('/admin/auth/login', dto),
};
