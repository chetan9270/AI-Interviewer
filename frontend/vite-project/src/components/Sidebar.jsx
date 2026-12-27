import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FiGrid, FiVideo, FiFileText, FiMap,
  FiPlus, FiLogOut, FiMenu, FiX, FiChevronLeft,
  FiChevronRight, FiZap,
  FiFile
} from "react-icons/fi";
import { FcClearFilters } from "react-icons/fc";

const links = [
  { label: "Overview", icon: FiGrid },
  { label: "Interviews", icon: FiVideo },
  { label: "Resume Builder", icon: FiFileText },
  { label: "Resume Scorer", icon: FiFile },
  { label: "Roadmap Builder", icon: FiMap },
];

export default function Sidebar({
  user,
  active,
  onNavigate,
  onNewInterview,
  onLogout,
}) {
  const [expanded, setExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  function navigate(label) {
    onNavigate(label);
    setMobileOpen(false);
  }

  const content = (showText, mobile = false) => (
    <>
      <div className="flex h-16 items-center justify-between px-3">
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-violet-600 p-2 text-white">
            <FiZap size={22} />
          </span>
          {showText && <span className="text-xl font-bold">Fresher AI</span>}
        </div>
        {mobile ? (
          <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <FiX size={22} />
          </button>
        ) : (
          <button
            onClick={() => setExpanded(!expanded)}
            aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}
          >
            {expanded ? <FiChevronLeft /> : <FiChevronRight />}
          </button>
        )}
      </div>

      <div className="px-3 pt-5">
        <button
          onClick={() => {
            setMobileOpen(false);
            onNewInterview();
          }}
          title="New Interview"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 p-3 font-medium text-white hover:bg-violet-700"
        >
          <FiPlus size={20} />
          {showText && "New Interview"}
        </button>
      </div>

      <nav className="mt-8 flex-1 px-3">
        {showText && (
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
            Agents
          </p>
        )}

        {links.map(({ label, icon: Icon }) => (
          <button
            key={label}
            title={label}
            onClick={() => navigate(label)}
            className={`mb-2 flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors ${
              active === label
                ? "bg-violet-100 text-violet-700"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Icon size={20} className="shrink-0" />
            {showText && <span className="text-sm font-medium">{label}</span>}
          </button>
        ))}
      </nav>

      <div className="border-t border-gray-200 p-3">
        <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-2">
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt="Profile"
              className="h-10 w-10 rounded-full object-cover"
            />
          ) : (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-700">
              {user?.name?.[0] || "U"}
            </span>
          )}
          {showText && (
            <div className="min-w-0">
              <p className="truncate font-semibold">{user?.name || "User"}</p>
              <p className="text-xs text-gray-500">
                {user?.interviewCoins ?? 0} interview coins
              </p>
            </div>
          )}
        </div>
        <button
          onClick={onLogout}
          title="Logout"
          className="mt-2 flex w-full items-center gap-3 rounded-xl p-3 text-red-600 hover:bg-red-50"
        >
          <FiLogOut size={20} />
          {showText && "Logout"}
        </button>
      </div>
    </>
  );

  return (
    <>
      <motion.aside
        animate={{ width: expanded ? 260 : 76 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="hidden h-screen shrink-0 flex-col overflow-hidden border-r border-gray-200 bg-white md:flex"
      >
        {content(expanded)}
      </motion.aside>

      <button
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
        className="fixed left-4 top-4 z-30 rounded-lg bg-white p-3 shadow md:hidden"
      >
        <FiMenu size={22} />
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 md:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25 }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white md:hidden"
            >
              {content(true, true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}