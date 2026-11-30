import { describe, it, expect } from 'vitest';
import { filterUsers } from '../../../presentation/pages/admin/users/filterUsers';
import type { UserData } from '../../../presentation/context/AdminDataContext';

const users: UserData[] = [
  { id: 1, name: 'Angélica Camacho', email: 'admin@ecosalud.com', role: 'ADMIN', status: 'ACTIVE', joinedAt: '2025-06-01' },
  { id: 2, name: 'Carlos López', email: 'carlos.lopez@gmail.com', role: 'PATIENT', status: 'INACTIVE', joinedAt: '2025-11-20' },
  { id: 3, name: 'Laura Martínez', email: 'laura.m@gmail.com', role: 'PATIENT', status: 'ACTIVE', joinedAt: '2026-03-05' },
];

const ids = (list: UserData[]) => list.map((u) => u.id);

describe('filterUsers', () => {
  it('devuelve todos sin búsqueda ni filtro', () => {
    expect(ids(filterUsers(users, '', 'ALL'))).toEqual([1, 2, 3]);
  });

  it('busca por nombre ignorando tildes y mayúsculas', () => {
    expect(ids(filterUsers(users, 'ANGELICA', 'ALL'))).toEqual([1]);
  });

  it('busca por correo', () => {
    expect(ids(filterUsers(users, 'gmail', 'ALL'))).toEqual([2, 3]);
  });

  it('combina la búsqueda con el estado', () => {
    expect(ids(filterUsers(users, 'gmail', 'ACTIVE'))).toEqual([3]);
    expect(ids(filterUsers(users, 'gmail', 'INACTIVE'))).toEqual([2]);
    expect(ids(filterUsers(users, 'laura', 'INACTIVE'))).toEqual([]);
  });
});
