const DEFAULT_BASE_PATH = '/zona-sumba';

export function withBasePath(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const rawBase = process.env.NEXT_PUBLIC_BASE_PATH ?? DEFAULT_BASE_PATH;
  const normalizedBase =
    rawBase && rawBase !== '/'
      ? rawBase.startsWith('/')
        ? rawBase.replace(/\/+$/, '')
        : `/${rawBase.replace(/\/+$/, '')}`
      : '';
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}
