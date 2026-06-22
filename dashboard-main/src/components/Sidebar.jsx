// src/components/Sidebar.jsx

import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { LayoutDashboard, FolderKanban, Zap, LogOut } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export default function Sidebar({
  activeTab,
  setActiveTab,
}) {
  return (
    <aside className="w-72 h-screen shrink-0 relative overflow-hidden border-r border-yellow-200/50 bg-gradient-to-b from-[#FFFBEA] via-[#FFF5D6] to-[#FFE89A]">

      {/* Soft Glow Background */}
      <div className="absolute top-34 left-1/2 -translate-x-1/2 w-48 h-48 bg-yellow-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-40 left-1/2 -translate-x-1/2 w-64 h-64 bg-yellow-300/10 rounded-full blur-3xl" />

      {/* Header */}
      <div className="relative z-10 flex flex-col items-center pt-8 px-6">

        <img
          src="/kesco-logo.png"
          alt="KESCO Logo"
          className="w-100 h-100 object-contain drop-shadow-lg scale-200"
        />

        <h1 className="mt-1 text-center text-2xl font-bold text-gray-900 tracking-tight">
          Kanpur Electricity
          <br />
          Supply Company Ltd.
        </h1>

        {/* <p className="mt-2 text-center text-sm text-black-600 leading-relaxed">
          Kanpur Electricity
          <br />
          Supply Company Ltd.
        </p> */}
      </div>

      {/* Navigation */}
      <nav className="relative z-5 mt-5 px-4 space-y-4">

        <NavItem
          icon={<LayoutDashboard size={20} />}
          label="Dashboard"
          active={activeTab === "dashboard"}
          onClick={() => setActiveTab("dashboard")}
        />

        <NavItem
          icon={<FolderKanban size={20} />}
          label="Projects"
          active={activeTab === "projects"}
          onClick={() => setActiveTab("projects")}
        />

         <NavItem
          icon={<FolderKanban size={20} />}
          label="Meetings"
          active={activeTab === "meetings"}
          onClick={() => setActiveTab("meetings")}
        />

      </nav>

      {/* Power Grid Background */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none overflow-hidden">
        <img
          src="/power-grid.png"
          alt=""
          className="w-full min-h-[700px] object-cover opacity-30 filter blur-xs scale-100"
        />
      </div>

      {/* Auth area */}
      <div className="absolute bottom-28 left-5 right-5 z-20">
        <AuthArea />
      </div>

      {/* Footer */}
      <div className="absolute bottom-8 left-5 right-5 z-10">

        <div className="flex items-center gap-4 bg-white/30 backdrop-blur-md rounded-2xl p-3 border border-white/40">

          <div className="w-12 h-12 rounded-full bg-white/70 flex items-center justify-center shadow-sm">
            <Zap size={25} className="text-yellow-500" />
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-800">
              Powering progress.
            </p>
            <p className="text-sm text-gray-700">
              Building a brighter future.
            </p>
          </div>

        </div>

      </div>

    </aside>
  );
}

function NavItem({
  icon,
  label,
  active,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className={`group relative w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 text-lg font-medium ${
        active
          ? `
            bg-white/40
            backdrop-blur-xl
            border border-white/50
            shadow-lg
            text-gray-900
          `
          : `
            text-gray-700
            hover:bg-white/25
            hover:backdrop-blur-md
          `
      }`}
    >
      {active && (
        <div className="absolute left-0 top-3 bottom-3 w-1 rounded-full bg-[#F5C400]" />
      )}

      <span className="ml-2">
        {icon}
      </span>

      <span>{label}</span>
    </button>
  );
}

function AuthArea() {
  const { user, signIn, signOut, authError, clearAuthError } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const openModal = useCallback(() => {
    clearAuthError();
    setEmail('');
    setPassword('');
    setModalOpen(true);
  }, [clearAuthError]);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    clearAuthError();
  }, [clearAuthError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearAuthError();
    setLoading(true);
    try {
      await signIn(email.trim(), password);
      setModalOpen(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!modalOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen, closeModal]);

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-2xl border border-white/50 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-700 font-bold">
            {user ? (user.email || 'U').slice(0, 2).toUpperCase() : 'ID'}
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">{user ? user.email : 'Admin Sign in'}</p>
            <p className={`text-xs ${user ? 'text-green-600' : 'text-gray-500'}`}>
              {user ? 'Access granted' : ''}
            </p>
          </div>
        </div>
        {user ? (
          <button onClick={async () => { clearAuthError(); await signOut(); }} className="bg-white text-gray-700 px-3 py-1 rounded-xl text-xs flex items-center gap-1">
            <LogOut size={14} /> Sign out
          </button>
        ) : null}
      </div>

      {!user ? (
        <>
          <button
            type="button"
            onClick={openModal}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-3 py-2 rounded-xl text-sm font-semibold"
          >
            Sign in
          </button>
          <p className="mt-3 text-xs text-gray-500 text-center w-full">Access restricted.</p>
        </>
      ) : null}

      {modalOpen && createPortal(
        <div onClick={closeModal} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-8">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl rounded-[32px] bg-white p-8 shadow-2xl max-h-[calc(100vh-6rem)] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Sign in</h2>
                <p className="text-sm text-gray-500">Enter authorised email and password.</p>
              </div>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-700 text-xl leading-none">×</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm"
                  placeholder="Password"
                  required
                  minLength={6}
                />
              </div>
              {authError && (
                <div className="text-xs text-red-500 bg-red-50 rounded-xl px-3 py-2">
                  {authError}
                </div>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 py-3 rounded-2xl text-sm font-semibold disabled:opacity-60"
              >
                {loading ? 'Signing in…' : 'Continue'}
              </button>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
