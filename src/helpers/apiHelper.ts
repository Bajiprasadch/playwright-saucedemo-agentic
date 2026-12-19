import { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiHelper {
  constructor(private readonly request: APIRequestContext) {}

  async get(endpoint: string, headers?: Record<string, string>): Promise<APIResponse> {
    return this.request.get(endpoint, { headers });
  }

  async post<T>(endpoint: string, data: T, headers?: Record<string, string>): Promise<APIResponse> {
    return this.request.post(endpoint, { data, headers });
  }

  async put<T>(endpoint: string, data: T, headers?: Record<string, string>): Promise<APIResponse> {
    return this.request.put(endpoint, { data, headers });
  }

  async delete(endpoint: string, headers?: Record<string, string>): Promise<APIResponse> {
    return this.request.delete(endpoint, { headers });
  }
}
