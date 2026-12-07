import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './features/landing/components/Header';
import { Main } from './features/landing/components/Main';
import { Footer } from './features/landing/components/Footer';

const Login = lazy(() =>
  import('./features/auth/components/Login').then((m) => ({ default: m.Login }))
);
const Register = lazy(() =>
  import('./features/auth/components/Register').then((m) => ({ default: m.Register }))
);
const ForgotPassword = lazy(() =>
  import('./features/auth/components/ForgotPassword').then((m) => ({ default: m.ForgotPassword }))
);
const Rickandmorty = lazy(() =>
  import('./features/landing/components/Rickandmorty').then((m) => ({ default: m.Rickandmorty }))
);

function App() {
  return (
    <Router basename="/t1_react">
      <div className="d-flex flex-column min-vh-100">
        <Header />

        <Suspense fallback={<div className="text-center py-5 text-dark fw-semibold">Cargando contenido...</div>}>
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Register />} />
            <Route path="/recuperar-password" element={<ForgotPassword />} />
            <Route path="/rickandmorty" element={<Rickandmorty />} />
            <Route path="/inversion" element={<Main />} />
          </Routes>
        </Suspense>

        <Footer />
      </div>
    </Router>
  );
}

export default App;