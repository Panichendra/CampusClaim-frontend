import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Home from './pages/Home';
import BrowseItems from './pages/BrowseItems';
import ReportItem from './pages/ReportItem';
import ItemDetails from './pages/ItemDetails';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import { ToastContainer } from 'react-toastify';

import { DarkModeProvider } from './context/DarkModeContext';
import { ThemeProvider } from './context/ThemeContext';

const router = createBrowserRouter([
  {
    path: "/", // landing page
    element: <Home />,
  },
  {
    path: "/dashboard",  // route for personal dashboard which covered with protected so no one can see details directly
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/browse", // route for browsing items
    element: <BrowseItems />,
  },
  {
    path: "/items/:id", // Dynamic route for individual items
    element: <ItemDetails />,
  },
  {
    path: "/register", // user registration page
    element: <Register />,
  },
  {
    path: "/login",  //user login page
    element: <Login />,
  },
  {
    path: "/report-item",  // items reporting form which is protected so that it is personal to each user
    element: (
      <ProtectedRoute>
        <ReportItem />
      </ProtectedRoute>
    ),
  },
]);

function AppContent() {
  return (
    <div className="font-sans antialiased text-gray-900 dark:text-gray-100 bg-gradient-to-br from-white via-blue-50 to-blue-100 dark:bg-gray-900 transition-colors duration-200">
      <RouterProvider router={router} />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <DarkModeProvider>
        <AppContent />
      </DarkModeProvider>
    </ThemeProvider>
  );
}

export default App;