import React, { useMemo, useState } from 'react';
import { useUsers } from '../context/UserContext';
import { User } from '../types';
import UserFormModal from './UserFormModal';
import ConfirmDialog from './ConfirmDialog';
import Pagination from './Pagination';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';

export default function UserTable({ search }: { search: string }) {
  const { state, dispatch } = useUsers();
  const [editing, setEditing] = useState<User | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<{ id: number; name: string } | null>(null);

  // Pagination
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return state.users;
    return state.users.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  }, [state.users, search]);

  const totalPages = Math.ceil(filtered.length / perPage) || 1;
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  function handleAdd(u: Omit<User, 'id'> & { id?: number }) {
    const maxId = state.users.reduce((m, cur) => Math.max(m, cur.id), 0);
    const id = (u.id ?? maxId + 1);
    dispatch({ type: 'ADD_USER', payload: { ...u, id } as User });
    toast.success('User created');
  }

  function handleUpdate(u: User) {
    dispatch({ type: 'UPDATE_USER', payload: u });
    toast.info('User updated');
  }

  function handleDelete(id: number) {
    dispatch({ type: 'DELETE_USER', payload: id });
    toast.success('User deleted');
  }

  if (state.loading) return <div className="p-6">Loading users...</div>;
  if (state.error) return <div className="p-6 text-rose-400">Error: {state.error}</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => setShowCreate(true)} className="px-3 py-2 rounded-md bg-gradient-to-r from-indigo-500 to-cyan-400 text-white font-semibold flex items-center gap-2">
          + Create User
        </button>
        <div className="text-sm text-white/80">{state.users.length} users</div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="text-sm text-white/70 border-b border-white/5">
              <th className="text-left px-3 py-2">Name</th>
              <th className="text-left px-3 py-2">Email</th>
              <th className="text-left px-3 py-2">Phone</th>
              <th className="text-left px-3 py-2">Company</th>
              <th className="text-left px-3 py-2">Actions</th>
            </tr>
          </thead>
          <AnimatePresence>
            <tbody>
              {pageItems.map((u) => (
                <motion.tr key={u.id} initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-6 }} transition={{ duration:0.18 }} className="border-b border-white/3 hover:bg-white/3">
                  <td className="px-3 py-3 text-white">{u.name}</td>
                  <td className="px-3 py-3 text-sm text-white/80">{u.email}</td>
                  <td className="px-3 py-3 text-sm text-white/80">{u.phone}</td>
                  <td className="px-3 py-3 text-sm text-white/80">{u.company?.name ?? '-'}</td>
                  <td className="px-3 py-3">
                    <button onClick={() => setEditing(u)} className="px-2 py-1 rounded-md bg-white/6 text-white mr-2">Edit</button>
                    <button onClick={() => setConfirmDelete({ id: u.id, name: u.name })} className="px-2 py-1 rounded-md bg-rose-600/30 text-rose-200">Delete</button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </AnimatePresence>
        </table>
      </div>

      <Pagination page={page} totalPages={totalPages} onPage={(p) => setPage(p)} />

      {showCreate && (
        <UserFormModal
          onClose={() => setShowCreate(false)}
          onSave={(u) => handleAdd(u)}
        />
      )}

      {editing && (
        <UserFormModal
          initial={editing}
          onClose={() => setEditing(null)}
          onSave={(u) => handleUpdate(u as User)}
        />
      )}

      {confirmDelete && (
        <ConfirmDialog
          message={`Delete ${confirmDelete.name}?`}
          onCancel={() => setConfirmDelete(null)}
          onConfirm={() => {
            handleDelete(confirmDelete.id);
            setConfirmDelete(null);
          }}
        />
      )}
    </div>
  );
}
