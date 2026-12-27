import { motion, AnimatePresence } from "motion/react";
import { FiX } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/firebase";
import api from "../utils/axios"

export default function LoginModal({ isOpen, onClose }) {
  const GoogleAuthHandler = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const token = await result.user.getIdToken();
      const response = await api.post("/api/auth/login", { token });

      onClose()
      console.log(response.data)

      
    } catch (error) {
      console.error("Google sign-in failed:", error);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-white/20 bg-slate-900/95 p-8 text-white shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close login"
              className="absolute right-5 top-5 rounded-full p-2 text-gray-400 hover:bg-white/10 hover:text-white"
            >
              <FiX size={22} />
            </button>

            <div className="text-center">
              <h2 id="login-title" className="text-3xl font-bold">
                Welcome Back
              </h2>
              <p className="mt-3 text-sm text-gray-300">
                Sign in to continue to AI-Intervier.
              </p>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={GoogleAuthHandler}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-white px-5 py-3 font-semibold text-gray-900"
            >
              <FcGoogle size={24} />
              Continue with Google
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}