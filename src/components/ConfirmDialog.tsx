import React from 'react';
import { motion } from 'framer-motion';

export default function ConfirmDialog({ message, onConfirm, onCancel }: { message: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} className="bg-slate-800 rounded-lg p-5 w-full max-w-sm">
        <p className="text-white/90">{message}</p>
        <div className="flex justify-end gap-2 mt-4">
          <button onClick={onCancel} className="px-3 py-1 rounded-md bg-white/6 text-white">Cancel</button>
          <button onClick={onConfirm} className="px-3 py-1 rounded-md bg-rose-500 text-white">Confirm</button>
        </div>
      </motion.div>
    </div>
  );
}
