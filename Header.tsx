import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileDropdown from './ProfileDropdown';

export default function Header() {
  return (
    <header className="bg-slate-800 border-b border-slate-700 px-8 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white text-xl">Dashboard</h2>
          <p className="text-slate-400 text-sm">Welcome back, Admin</p>
        </div>
        <ProfileDropdown />
      </div>
    </header>
  );
}
