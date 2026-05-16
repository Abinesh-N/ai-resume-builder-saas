export interface ApiRouteManifestEntry {
  module: 'auth' | 'users' | 'resumes' | 'templates' | 'payments' | 'pdf' | 'ai';
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  path: string;
}

export const API_ROUTE_MANIFEST: ApiRouteManifestEntry[] = [
  { module: 'auth', method: 'POST', path: '/auth/register' },
  { module: 'auth', method: 'POST', path: '/auth/login' },
  { module: 'auth', method: 'POST', path: '/auth/refresh' },
  { module: 'users', method: 'GET', path: '/users/me' },
  { module: 'resumes', method: 'GET', path: '/resumes' },
  { module: 'resumes', method: 'POST', path: '/resumes' },
  { module: 'resumes', method: 'PATCH', path: '/resumes/:resumeId/template' },
  { module: 'templates', method: 'GET', path: '/templates' },
  { module: 'payments', method: 'POST', path: '/payments/orders' },
  { module: 'payments', method: 'POST', path: '/payments/verify' },
  { module: 'pdf', method: 'POST', path: '/pdf/:resumeId/export' },
  { module: 'ai', method: 'POST', path: '/ai/assist' },
];
