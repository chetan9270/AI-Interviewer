import { Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import InterviewStart from "./pages/InterviewStart";
import InterviewPage from "./pages/InterviewPage";
import InterviewReport from "./pages/InterviewReport";
import { getcurrentuser } from "./apis/user.api";

const App = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getUser = async () => {
      try {
        const data = await getcurrentuser()
        setUser(data)
      } catch (error) {
        console.error('Failed to get current user:', error)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    getUser()
  }, [])

  if (loading) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-950">
      <div
        className="h-12 w-12 animate-spin rounded-full border-4 border-gray-700 border-t-violet-500"
        aria-hidden="true"
      />
      <p role="status" className="animate-pulse text-sm text-gray-300">
        Loading...
      </p>
    </div>
  )
}

// const protectedPage = (page) =>
//     user ? page : <Navigate to="/" replace />;

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/dashboard"
        element={
          <Dashboard
            user={user}
            onNewInterview={() => console.log('Open interview form')}
            onLogout={() => console.log('Logout')}
          />
        }
      />
      <Route path="/interview" element={<InterviewStart user={user} />} />
      <Route path="/interview/:id" element={<InterviewPage user={user} />} />
      <Route path="/interview/:id/report" element={(<InterviewReport />)} />
    </Routes>
  )
}

export default App