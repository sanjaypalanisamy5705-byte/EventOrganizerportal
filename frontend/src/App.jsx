import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { HomePage }     from './pages/HomePage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import {
  DashboardPage, EventsPage, EventDetailPage,
  CreateEventPage, MyEventsPage, MyRegistrationsPage
} from './pages/Pages';
import './styles/global.css';

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}
function PublicRoute({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"                  element={<HomePage />} />
          <Route path="/events"            element={<EventsPage />} />
          <Route path="/events/:id"        element={<EventDetailPage />} />
          <Route path="/login"             element={<PublicRoute><LoginPage /></PublicRoute>} />
          <Route path="/register"          element={<PublicRoute><RegisterPage /></PublicRoute>} />
          <Route path="/dashboard"         element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
          <Route path="/create-event"      element={<PrivateRoute><CreateEventPage /></PrivateRoute>} />
          <Route path="/events/:id/edit"   element={<PrivateRoute><CreateEventPage editMode /></PrivateRoute>} />
          <Route path="/my-events"         element={<PrivateRoute><MyEventsPage /></PrivateRoute>} />
          <Route path="/my-registrations"  element={<PrivateRoute><MyRegistrationsPage /></PrivateRoute>} />
          <Route path="*"                  element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
