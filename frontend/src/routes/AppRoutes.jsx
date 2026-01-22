import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import MainLayout from '../components/Layout/MainLayout';

// Páginas
import Login from "../pages/Login/Login";
import CadastroAdmin from "../pages/CadastroAdmin/CadastroAdmin"; 
import Dashboard from '../pages/Dashboard/Dashboard';
import CadastroAluno from '../pages/CadastroAluno/CadastroAluno';
import CadastroProfessores from "../pages/CadastroProfessores/CadastroProfessores";
import CadastroDisciplina from '../pages/CadastroDisciplina/CadastroDisciplina';
import CadastroPeriodoLetivo from '../pages/CadastroPeriodoLetivo/CadastroPeriodoLetivo';
import RelatorioAlunos from '../pages/Relatorios/RelatorioAlunos';
import DetalheAluno from '../pages/DetalheAluno/DetalheAluno';
import Sobre from "../pages/Nav/Sobre";
import Inicio from "../pages/Nav/Inicio";
import Contato from "../pages/Nav/Contato";

// Componente "Guarda-Costas": Só deixa passar se tiver token
const PrivateRoute = () => {
  const token = localStorage.getItem("token");
  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default function AppRoutes() {
  return (
    <Routes>
      {/* --- Rotas Públicas (Ficam fora do MainLayout para não ter menu) --- */}
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro-admin" element={<CadastroAdmin />} />

      {/* --- Rotas Privadas (Protegidas) --- */}
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<MainLayout />}>
            {/* Se tentar acessar a raiz, joga pro dashboard */}
            <Route index element={<Navigate to="/dashboard" replace />} />
            
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="cadastro-aluno" element={<CadastroAluno />} />
            <Route path="cadastro-professores" element={<CadastroProfessores />} />
            <Route path="cadastro-disciplina" element={<CadastroDisciplina />} />
            <Route path="cadastro-periodo-letivo" element={<CadastroPeriodoLetivo />} />
            <Route path="relatorio-alunos" element={<RelatorioAlunos />} />
            <Route path="aluno/:id" element={<DetalheAluno />} />
            <Route path="inicio" element={<Inicio />} />
            <Route path="sobre" element={<Sobre />} />
            <Route path="contato" element={<Contato />} />

            <Route path="*" element={<div style={{ padding: 20 }}>Página não encontrada</div>} />
        </Route>
      </Route>
    </Routes>
  );
}
