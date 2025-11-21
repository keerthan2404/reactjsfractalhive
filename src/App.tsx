import React, { useState } from 'react';
import { UserProvider } from './context/UserContext';
import SearchBar from './components/SearchBar';
import UserTable from './components/UserTable';
import './index.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  const [q, setQ] = useState('');
  const heroImage = "public\\React-State-Management.jpg";

  return (
    <UserProvider>
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <header className="bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-2xl p-6 flex items-center justify-between shadow-lg">
          <div>
            <h1 className="text-2xl font-bold text-white">React User Manager</h1>
            <p className="text-white/90 mt-1">Manage users — create, edit, search and delete with style.</p>
            <div className="mt-3">
              <SearchBar value={q} onChange={(s)=>setQ(s)} />
            </div>
          </div>
          <img src={heroImage} alt="hero" className="w-100 h-28 object-cover rounded-lg shadow-xl" />
        </header>

        <main className="bg-slate-900 rounded-2xl p-6 shadow-inner">
          <UserTable search={q} />
        </main>

        <ToastContainer position="top-right" theme="dark" />
      </div>
    </UserProvider>
  );
}
