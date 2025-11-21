import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { userSchema, UserFormValues } from '../utils/validators';
import { User } from '../types';
import { motion } from 'framer-motion';

export default function UserFormModal({
  initial,
  onClose,
  onSave,
}: {
  initial?: User | null;
  onClose: () => void;
  onSave: (u: Omit<User, 'id'> & { id?: number }) => void;
}) {
  const { register, handleSubmit, reset, formState } = useForm<UserFormValues>({ resolver: zodResolver(userSchema) });

  useEffect(() => {
    if (initial) {
      reset({ name: initial.name, email: initial.email, phone: initial.phone ?? '', companyName: initial.company?.name ?? '' });
    } else {
      reset({ name: '', email: '', phone: '', companyName: '' });
    }
  }, [initial, reset]);

  function submit(data: UserFormValues) {
    const user: any = {
      name: data.name,
      email: data.email,
      phone: data.phone || '',
      company: data.companyName ? { name: data.companyName } : null,
    };
    if (initial?.id) user.id = initial.id;
    onSave(user);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <motion.form initial={{ y:20, opacity:0 }} animate={{ y:0, opacity:1 }} className="bg-slate-900 rounded-lg p-6 w-full max-w-md" onSubmit={handleSubmit(submit)}>
        <h3 className="text-white text-lg font-semibold mb-3">{initial ? 'Edit User' : 'Create User'}</h3>

        <label className="block mb-2 text-sm text-white/80">Name
          <input {...register('name')} className="mt-1 w-full rounded-md p-2 bg-transparent border border-white/6 text-white outline-none" />
          {formState.errors.name && <p className="text-rose-400 text-sm mt-1">{String(formState.errors.name?.message)}</p>}
        </label>

        <label className="block mb-2 text-sm text-white/80">Email
          <input {...register('email')} className="mt-1 w-full rounded-md p-2 bg-transparent border border-white/6 text-white outline-none" />
          {formState.errors.email && <p className="text-rose-400 text-sm mt-1">{String(formState.errors.email?.message)}</p>}
        </label>

        <label className="block mb-2 text-sm text-white/80">Phone
          <input {...register('phone')} className="mt-1 w-full rounded-md p-2 bg-transparent border border-white/6 text-white outline-none" />
        </label>

        <label className="block mb-2 text-sm text-white/80">Company Name
          <input {...register('companyName')} className="mt-1 w-full rounded-md p-2 bg-transparent border border-white/6 text-white outline-none" />
        </label>

        <div className="flex justify-end gap-2 mt-4">
          <button type="button" onClick={onClose} className="px-3 py-1 rounded-md bg-white/6 text-white">Cancel</button>
          <button type="submit" className="px-3 py-1 rounded-md bg-gradient-to-r from-indigo-500 to-cyan-400 text-white font-semibold">Save</button>
        </div>
      </motion.form>
    </div>
  );
}
