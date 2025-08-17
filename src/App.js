import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Composants
import LoginPage from './components/Login.js';
import Responsable from './components/Responsable.js';
import Produits from './components/Produits.js';
import Utilisateurs from './components/Utilisateurs.js';
import Fournisseurs from './components/Fournisseurs.js';
import ResetPassword from './components/ResetPassword.js';
import AdminDemandes from './components/AdminDemandes.js';
import EmployeDemandes from './components/EmployeDemandes.js';
import AdminSidebar from './components/AdminSidebar.js';
import EmployeSidebar from './components/EmployeSidebar.js';
import ResponsableSidebar from './components/ResponsableSidebar.js';

// Layout général avec sidebar
function Layout({ sidebar, children }) {
  return (
    <div style={{ display: 'flex' }}>
      {sidebar}
      <div
        style={{
          flex: 1,
          marginLeft: sidebar ? '220px' : '0',
          padding: '1rem',
          transition: 'margin-left 0.3s ease'
        }}
      >
        {children}
      </div>
    </div>
  );
}

// Layout spécifique par rôle
function ResponsableLayout({ children }) {
  return <Layout sidebar={<ResponsableSidebar />}>{children}</Layout>;
}

function AdminLayout({ children }) {
  return <Layout sidebar={<AdminSidebar />}>{children}</Layout>;
}

function EmployeLayout({ children }) {
  return <Layout sidebar={<EmployeSidebar />}>{children}</Layout>;
}

// App principal
export default function App() {
  return (
    <Router>
      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Routes responsables */}
        <Route
          path="/responsable"
          element={
            <ResponsableLayout>
              <Responsable />
            </ResponsableLayout>
          }
        />
        <Route
          path="/produits"
          element={
            <ResponsableLayout>
              <Produits />
            </ResponsableLayout>
          }
        />
        <Route
          path="/utilisateurs"
          element={
            <ResponsableLayout>
              <Utilisateurs />
            </ResponsableLayout>
          }
        />
        <Route
          path="/fournisseurs"
          element={
            <ResponsableLayout>
              <Fournisseurs />
            </ResponsableLayout>
          }
        />
        <Route
          path="/reset-password"
          element={
            <ResponsableLayout>
              <ResetPassword />
            </ResponsableLayout>
          }
        />

        {/* Routes admin */}
        <Route path="/admin" element={<Navigate to="/admin/demandes" replace />} />
        <Route
          path="/admin/demandes"
          element={
            <AdminLayout>
              <AdminDemandes />
            </AdminLayout>
          }
        />

        {/* Routes employé */}
        <Route path="/employe" element={<Navigate to="/employe/demandes" replace />} />
        <Route
          path="/employe/demandes"
          element={
            <EmployeLayout>
              <EmployeDemandes />
            </EmployeLayout>
          }
        />

        {/* Page non trouvée */}
        <Route path="*" element={<div>Page non trouvée</div>} />
      </Routes>
    </Router>
  );
}
