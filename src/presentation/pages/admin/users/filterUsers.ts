import type { UserData } from '../../../context/AdminDataContext';

export type StatusFilter = 'ALL' | UserData['status'];

// Ignora mayúsculas y tildes: "angelica" encuentra "Angélica".
const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

export function filterUsers(users: UserData[], query: string, status: StatusFilter): UserData[] {
  const q = normalize(query);
  return users.filter((u) =>
    (status === 'ALL' || u.status === status) &&
    (!q || normalize(u.name).includes(q) || normalize(u.email).includes(q)),
  );
}
