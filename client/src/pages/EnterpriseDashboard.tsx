import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BarChart3, Users, TrendingUp, Download, ArrowLeft, LogOut, Filter, Search } from 'lucide-react';
import { useLocation } from 'wouter';

interface EmployeeResult {
  id: number;
  employeeName: string;
  employeeEmail: string;
  department: string;
  position: string;
  testType: 'riasec' | 'talentview' | 'disc';
  profile: string;
  createdAt: string;
}

interface DashboardStats {
  totalTests: number;
  averageScore: number;
  topProfiles: Record<string, number>;
  departmentBreakdown: Record<string, number>;
}

export default function EnterpriseDashboard() {
  const [, setLocation] = useLocation();
  const [companyName, setCompanyName] = useState('');
  const [employees, setEmployees] = useState<EmployeeResult[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTestType, setFilterTestType] = useState<'all' | 'riasec' | 'talentview' | 'disc'>('all');

  useEffect(() => {
    // Recuperar dados da empresa do localStorage
    const savedCompanyData = localStorage.getItem('enterpriseData');
    if (savedCompanyData) {
      try {
        const data = JSON.parse(savedCompanyData);
        setCompanyName(data.companyName || 'Minha Empresa');
      } catch (err) {
        console.error('Erro ao carregar dados da empresa:', err);
      }
    }

    // TODO: Buscar resultados de testes dos colaboradores da API
    // Por enquanto, usando dados de exemplo
    const mockEmployees: EmployeeResult[] = [
      {
        id: 1,
        employeeName: 'João Silva',
        employeeEmail: 'joao@empresa.com',
        department: 'TI',
        position: 'Desenvolvedor',
        testType: 'riasec',
        profile: 'RIA',
        createdAt: '2024-01-15',
      },
      {
        id: 2,
        employeeName: 'Maria Santos',
        employeeEmail: 'maria@empresa.com',
        department: 'RH',
        position: 'Gerente de Pessoas',
        testType: 'disc',
        profile: 'DI',
        createdAt: '2024-01-14',
      },
      {
        id: 3,
        employeeName: 'Carlos Oliveira',
        employeeEmail: 'carlos@empresa.com',
        department: 'Vendas',
        position: 'Gerente de Vendas',
        testType: 'talentview',
        profile: 'Empreendedor Estratégico',
        createdAt: '2024-01-13',
      },
    ];

    setEmployees(mockEmployees);

    // Calcular estatísticas
    const totalTests = mockEmployees.length;
    const profileCounts: Record<string, number> = {};
    const deptCounts: Record<string, number> = {};

    mockEmployees.forEach(emp => {
      profileCounts[emp.profile] = (profileCounts[emp.profile] || 0) + 1;
      deptCounts[emp.department] = (deptCounts[emp.department] || 0) + 1;
    });

    setStats({
      totalTests,
      averageScore: 75,
      topProfiles: profileCounts,
      departmentBreakdown: deptCounts,
    });

    setIsLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('enterpriseData');
    setLocation('/');
  };

  const handleExportCSV = () => {
    // TODO: Implementar exportação de dados em CSV
    alert('Exportação de CSV em desenvolvimento');
  };

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.employeeEmail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterTestType === 'all' || emp.testType === filterTestType;
    return matchesSearch && matchesFilter;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400">Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="container max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Dashboard da Empresa</h1>
            <p className="text-slate-400">{companyName}</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-slate-600 text-slate-200 hover:bg-slate-800"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">Total de Testes</p>
                <p className="text-3xl font-bold text-white">{stats?.totalTests || 0}</p>
              </div>
              <Users className="w-8 h-8 text-blue-400" />
            </div>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">Score Médio</p>
                <p className="text-3xl font-bold text-white">{stats?.averageScore || 0}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-400" />
            </div>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">Departamentos</p>
                <p className="text-3xl font-bold text-white">{Object.keys(stats?.departmentBreakdown || {}).length}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-purple-400" />
            </div>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-1">Taxa de Conclusão</p>
                <p className="text-3xl font-bold text-white">100%</p>
              </div>
              <Filter className="w-8 h-8 text-amber-400" />
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Top Profiles */}
          <Card className="bg-slate-800 border-slate-700 p-6">
            <h3 className="text-xl font-bold text-white mb-6">Perfis Mais Comuns</h3>
            <div className="space-y-4">
              {Object.entries(stats?.topProfiles || {}).map(([profile, count]) => (
                <div key={profile}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-300 font-semibold">{profile}</span>
                    <span className="text-white font-bold">{count}</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-blue-500 h-full"
                      style={{ width: `${(count / (stats?.totalTests || 1)) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Department Breakdown */}
          <Card className="bg-slate-800 border-slate-700 p-6">
            <h3 className="text-xl font-bold text-white mb-6">Testes por Departamento</h3>
            <div className="space-y-4">
              {Object.entries(stats?.departmentBreakdown || {}).map(([dept, count]) => (
                <div key={dept}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-300 font-semibold">{dept}</span>
                    <span className="text-white font-bold">{count}</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full"
                      style={{ width: `${(count / (stats?.totalTests || 1)) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Employees Table */}
        <Card className="bg-slate-800 border-slate-700 p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Resultados dos Colaboradores</h3>
            <Button
              onClick={handleExportCSV}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Exportar CSV
            </Button>
          </div>

          {/* Filters */}
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar por nome ou email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-700 text-white px-4 py-2 pl-10 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <select
              value={filterTestType}
              onChange={(e) => setFilterTestType(e.target.value as any)}
              className="bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="all">Todos os Testes</option>
              <option value="riasec">RIASEC</option>
              <option value="talentview">Talentview 3D</option>
              <option value="disc">DISC</option>
            </select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-slate-300 font-semibold">Nome</th>
                  <th className="text-left py-3 px-4 text-slate-300 font-semibold">Email</th>
                  <th className="text-left py-3 px-4 text-slate-300 font-semibold">Departamento</th>
                  <th className="text-left py-3 px-4 text-slate-300 font-semibold">Cargo</th>
                  <th className="text-left py-3 px-4 text-slate-300 font-semibold">Teste</th>
                  <th className="text-left py-3 px-4 text-slate-300 font-semibold">Perfil</th>
                  <th className="text-left py-3 px-4 text-slate-300 font-semibold">Data</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map(emp => (
                  <tr key={emp.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition">
                    <td className="py-3 px-4 text-slate-300">{emp.employeeName}</td>
                    <td className="py-3 px-4 text-slate-300">{emp.employeeEmail}</td>
                    <td className="py-3 px-4 text-slate-300">{emp.department}</td>
                    <td className="py-3 px-4 text-slate-300">{emp.position}</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/50 rounded-full text-blue-300 text-sm font-medium">
                        {emp.testType === 'riasec' && 'RIASEC'}
                        {emp.testType === 'talentview' && 'Talentview 3D'}
                        {emp.testType === 'disc' && 'DISC'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-white font-semibold">{emp.profile}</td>
                    <td className="py-3 px-4 text-slate-400">{emp.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredEmployees.length === 0 && (
            <div className="text-center py-8">
              <p className="text-slate-400">Nenhum resultado encontrado</p>
            </div>
          )}
        </Card>

        {/* Info Box */}
        <Card className="bg-blue-500/10 border border-blue-500/30 p-6">
          <h4 className="font-semibold text-blue-300 mb-2">💡 Dica para Melhorias de Equipe</h4>
          <p className="text-blue-200 text-sm">
            Use os dados dos testes para identificar oportunidades de desenvolvimento, formar equipes mais equilibradas e melhorar a dinâmica organizacional. Considere aplicar múltiplos testes para uma análise mais completa.
          </p>
        </Card>
      </div>
    </div>
  );
}
