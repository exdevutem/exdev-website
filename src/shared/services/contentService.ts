import { API_URL } from '../constants/api';
import { PublicMember, PublicProject } from '../types/content';

interface ApiCollection<T> { data: T[]; }

export const getPublicSpecialties = (signal: AbortSignal) =>
  getCollection<{ id: string; nombre: string }>('/specialties/public', signal);

export async function getPublicCatalog(kind: 'projects' | 'members', signal: AbortSignal) {
  const records = new Map<string, PublicMember | PublicProject>();
  const limit = 100;
  for (let offset = 0; ; offset += limit) {
    const page = await getCollection<PublicMember | PublicProject>(`/${kind}?limit=${limit}&offset=${offset}`, signal);
    let added = 0;
    for (const record of page) {
      const id = String(record.id);
      if (!records.has(id)) added++;
      records.set(id, record);
    }
    if (page.length < limit || added === 0) return Array.from(records.values());
  }
}

async function getCollection<T>(path: string, signal?: AbortSignal): Promise<T[]> {
  const response = await fetch(`${API_URL ?? ''}${path}`, { signal });
  if (!response.ok) throw new Error(`No fue posible cargar el contenido (${response.status})`);
  const payload = (await response.json()) as ApiCollection<T>;
  return payload.data;
}

export const getPublicMembers = (limit = 4, signal?: AbortSignal) =>
  getCollection<PublicMember>(`/members?limit=${limit}`, signal);

export const getPublicProjects = (limit = 100, signal?: AbortSignal) =>
  getCollection<PublicProject>(`/projects?limit=${limit}`, signal);
