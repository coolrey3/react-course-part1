import { describe, it, expect, vi, beforeEach } from 'vitest';
import createHttpService from './http-service';
import apiClient from './api-client';

// Mock the api-client module
vi.mock('./api-client', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  },
}));

describe('HttpService', () => {
  const endpoint = '/users';
  let service: ReturnType<typeof createHttpService>;

  beforeEach(() => {
    service = createHttpService(endpoint);
    vi.clearAllMocks();
  });

  describe('getAll', () => {
    it('calls apiClient.get with correct endpoint', () => {
      service.getAll();
      expect(apiClient.get).toHaveBeenCalledWith(
        endpoint,
        expect.objectContaining({ signal: expect.any(AbortSignal) })
      );
    });

    it('returns request and cancel function', () => {
      const result = service.getAll();
      expect(result).toHaveProperty('request');
      expect(result).toHaveProperty('cancel');
      expect(typeof result.cancel).toBe('function');
    });
  });

  describe('delete', () => {
    it('calls apiClient.delete with correct URL', () => {
      const id = 123;
      service.delete(id);
      expect(apiClient.delete).toHaveBeenCalledWith(`${endpoint}/${id}`);
    });
  });

  describe('create', () => {
    it('calls apiClient.post with endpoint and entity', () => {
      const entity = { name: 'John Doe', email: 'john@example.com' };
      service.create(entity);
      expect(apiClient.post).toHaveBeenCalledWith(endpoint, entity);
    });
  });

  describe('update', () => {
    it('calls apiClient.patch with correct URL and entity', () => {
      const entity = { id: 456, name: 'Jane Doe', email: 'jane@example.com' };
      service.update(entity);
      expect(apiClient.patch).toHaveBeenCalledWith(`${endpoint}/${entity.id}`, entity);
    });
  });
});
