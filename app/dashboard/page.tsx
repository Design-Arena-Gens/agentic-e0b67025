'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Sun, Home, FolderOpen, Calculator, User, LogOut, Zap, Battery, Droplets, Plus, TrendingUp, FileText } from 'lucide-react';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [projects, setProjects] = useState([
    { id: 1, name: 'Installation Résidentielle Casablanca', type: 'On-grid', date: '2025-10-20', status: 'En cours' },
    { id: 2, name: 'Ferme Solaire Marrakech', type: 'Off-grid', date: '2025-10-18', status: 'Terminé' },
    { id: 3, name: 'Pompage Agricole Agadir', type: 'Pompage', date: '2025-10-15', status: 'En cours' },
  ]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/auth/signin');
    } else {
      setUser(JSON.parse(userData));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-white shadow-lg fixed h-full">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Sun className="h-8 w-8 text-green-600" />
            <span className="text-xl font-bold text-gray-900">Green Energy</span>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          <Link href="/dashboard" className="flex items-center space-x-3 px-4 py-3 bg-green-50 text-green-600 rounded-lg font-medium">
            <Home className="h-5 w-5" />
            <span>Accueil</span>
          </Link>
          <Link href="/dashboard/projects" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition">
            <FolderOpen className="h-5 w-5" />
            <span>Mes projets</span>
          </Link>
          <Link href="/dashboard/calculate" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition">
            <Calculator className="h-5 w-5" />
            <span>Nouveau calcul</span>
          </Link>
          <Link href="/dashboard/profile" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition">
            <User className="h-5 w-5" />
            <span>Profil</span>
          </Link>
        </nav>

        <div className="absolute bottom-0 w-64 p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3 px-4 py-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition w-full"
          >
            <LogOut className="h-5 w-5" />
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Tableau de bord</h1>
            <p className="text-gray-600">Bienvenue, {user.name}! Gérez vos projets solaires en toute simplicité.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-green-600 p-3 rounded-lg">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-green-600">5</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Projets On-grid</h3>
              <p className="text-sm text-gray-600">Installations connectées au réseau</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-600 p-3 rounded-lg">
                  <Battery className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Projets Off-grid</h3>
              <p className="text-sm text-gray-600">Systèmes autonomes</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-cyan-600 p-3 rounded-lg">
                  <Droplets className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-cyan-600">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Pompage Solaire</h3>
              <p className="text-sm text-gray-600">Systèmes de pompage</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Actions rapides</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <Link href="/dashboard/calculate/ongrid" className="flex items-center space-x-4 p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Zap className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Calcul On-grid</h3>
                  <p className="text-sm text-gray-600">Nouveau projet</p>
                </div>
              </Link>

              <Link href="/dashboard/calculate/offgrid" className="flex items-center space-x-4 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Battery className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Calcul Off-grid</h3>
                  <p className="text-sm text-gray-600">Nouveau projet</p>
                </div>
              </Link>

              <Link href="/dashboard/calculate/pumping" className="flex items-center space-x-4 p-4 border-2 border-gray-200 rounded-lg hover:border-cyan-500 hover:bg-cyan-50 transition">
                <div className="bg-cyan-100 p-3 rounded-lg">
                  <Droplets className="h-6 w-6 text-cyan-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Pompage Solaire</h3>
                  <p className="text-sm text-gray-600">Nouveau projet</p>
                </div>
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Projets récents</h2>
              <Link href="/dashboard/projects" className="text-green-600 hover:text-green-700 font-semibold">
                Voir tout →
              </Link>
            </div>
            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg ${
                      project.type === 'On-grid' ? 'bg-green-100' :
                      project.type === 'Off-grid' ? 'bg-blue-100' : 'bg-cyan-100'
                    }`}>
                      {project.type === 'On-grid' && <Zap className="h-6 w-6 text-green-600" />}
                      {project.type === 'Off-grid' && <Battery className="h-6 w-6 text-blue-600" />}
                      {project.type === 'Pompage' && <Droplets className="h-6 w-6 text-cyan-600" />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{project.name}</h3>
                      <p className="text-sm text-gray-600">{project.type} • {project.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      project.status === 'Terminé' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {project.status}
                    </span>
                    <Link href={`/dashboard/projects/${project.id}`} className="text-green-600 hover:text-green-700">
                      <FileText className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
