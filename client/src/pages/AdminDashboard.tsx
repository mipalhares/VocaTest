import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, Plus, Eye, EyeOff, BarChart3, Users, TrendingUp, CheckCircle } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function AdminDashboard() {
  const [selectedCompanyId, setSelectedCompanyId] = useState<number | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [newCompanyName, setNewCompanyName] = useState('');
  const [newCompanyPassword, setNewCompanyPassword] = useState('');

  // Queries
  const { data: companies = [], isLoading: companiesLoading } = trpc.admin.getCompanies.useQuery();
  const { data: results = [], isLoading: resultsLoading } = trpc.admin.getCompanyResults.useQuery(
    { companyId: selectedCompanyId || 0 },
    { enabled: !!selectedCompanyId }
  );

  // Analytics queries
  const { data: testCountByCompany = [] } = trpc.admin.getTestCountByCompany.useQuery();
  const { data: monthlyStats = [] } = trpc.admin.getMonthlyStats.useQuery();
  const { data: riasecDistribution = {} } = trpc.admin.getRiasecDistribution.useQuery();
  const { data: conversionStats = { total: 0, acceptedCommunications: 0, acceptedLGPD: 0 } } = trpc.admin.getConversionStats.useQuery();
  const { data: demographicStats = {} } = trpc.admin.getDemographicStats.useQuery();

  // Mutations
  const createCompanyMutation = trpc.admin.createCompany.useMutation();

  const handleCreateCompany = async () => {
    if (!newCompanyName || !newCompanyPassword) return;
    try {
      await createCompanyMutation.mutateAsync({
        name: newCompanyName,
        password: newCompanyPassword,
      });
      setNewCompanyName('');
      setNewCompanyPassword('');
    } catch (error) {
      console.error('Error creating company:', error);
    }
  };

  const exportToCSV = () => {
    if (results.length === 0) return;

    const headers = [
      'Nome',
      'Email',
      'Telefone',
      'Faixa Etária',
      'Escolaridade',
      'Situação Profissional',
      'Perfil RIASEC',
      'Pontuação R',
      'Pontuação I',
      'Pontuação A',
      'Pontuação S',
      'Pontuação E',
      'Pontuação C',
      'Aceitou LGPD',
      'Aceita Comunicações',
      'Data',
    ];

    const rows = results.map((result) => {
      const scores = typeof result.scores === 'string' ? JSON.parse(result.scores) : result.scores;
      return [
        result.name,
        result.email,
        result.phone,
        result.ageRange,
        result.education,
        result.employment,
        result.riasecProfile,
        scores.R || 0,
        scores.I || 0,
        scores.A || 0,
        scores.S || 0,
        scores.E || 0,
        scores.C || 0,
        result.acceptedLGPD ? 'Sim' : 'Não',
        result.acceptedCommunications ? 'Sim' : 'Não',
        new Date(result.createdAt).toLocaleDateString('pt-BR'),
      ];
    });

    const csv = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `resultados-${selectedCompanyId}-${new Date().toISOString().split('T')[0]}.csv`);
    link.click();
  };

  // Prepare chart data
  const riasecChartData = Object.entries(riasecDistribution).map(([profile, count]) => ({
    name: profile,
    value: count as number,
  }));

  const demographicAgeData = demographicStats.ageRange 
    ? Object.entries(demographicStats.ageRange).map(([age, count]) => ({
        name: age,
        count: count as number,
      }))
    : [];

  const COLORS = ['#EA580C', '#2563EB', '#A855F7', '#10B981', '#F59E0B', '#64748B'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Painel Administrativo</h1>
          <p className="text-slate-400">Gerenciar empresas, visualizar métricas e baixar dados</p>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-700/50 border-slate-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total de Testes</p>
                <p className="text-3xl font-bold text-white">{conversionStats.total}</p>
              </div>
              <BarChart3 className="w-12 h-12 text-amber-500 opacity-50" />
            </div>
          </Card>

          <Card className="bg-slate-700/50 border-slate-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Empresas Parceiras</p>
                <p className="text-3xl font-bold text-white">{companies.length}</p>
              </div>
              <Users className="w-12 h-12 text-blue-500 opacity-50" />
            </div>
          </Card>

          <Card className="bg-slate-700/50 border-slate-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Taxa de Comunicações</p>
                <p className="text-3xl font-bold text-white">{conversionStats.communicationRate}%</p>
              </div>
              <TrendingUp className="w-12 h-12 text-green-500 opacity-50" />
            </div>
          </Card>

          <Card className="bg-slate-700/50 border-slate-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">LGPD Aceito</p>
                <p className="text-3xl font-bold text-white">{conversionStats.lgpdRate}%</p>
              </div>
              <CheckCircle className="w-12 h-12 text-purple-500 opacity-50" />
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Monthly Stats Chart */}
          <Card className="bg-slate-700/50 border-slate-600 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Testes por Mês</h2>
            {monthlyStats.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                  <Line type="monotone" dataKey="count" stroke="#F59E0B" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-slate-400">Sem dados</p>
            )}
          </Card>

          {/* RIASEC Distribution */}
          <Card className="bg-slate-700/50 border-slate-600 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Distribuição RIASEC</h2>
            {riasecChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={riasecChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {riasecChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-slate-400">Sem dados</p>
            )}
          </Card>

          {/* Tests by Company */}
          <Card className="bg-slate-700/50 border-slate-600 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Testes por Empresa</h2>
            {testCountByCompany.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={testCountByCompany}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="companyName" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                  <Bar dataKey="count" fill="#F59E0B" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-slate-400">Sem dados</p>
            )}
          </Card>

          {/* Age Distribution */}
          <Card className="bg-slate-700/50 border-slate-600 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Distribuição por Idade</h2>
            {demographicAgeData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={demographicAgeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                  <Bar dataKey="count" fill="#2563EB" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-slate-400">Sem dados</p>
            )}
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Companies */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-700/50 border-slate-600 p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Empresas Parceiras</h2>

              {companiesLoading ? (
                <p className="text-slate-400">Carregando...</p>
              ) : (
                <div className="space-y-2 mb-6 max-h-96 overflow-y-auto">
                  {companies.map((company) => (
                    <button
                      key={company.id}
                      onClick={() => setSelectedCompanyId(company.id)}
                      className={`w-full text-left p-3 rounded-lg transition ${
                        selectedCompanyId === company.id
                          ? 'bg-amber-500 text-slate-900 font-semibold'
                          : 'bg-slate-600/50 text-slate-200 hover:bg-slate-600'
                      }`}
                    >
                      <div className="font-semibold">{company.name}</div>
                      <div className="text-xs opacity-75">
                        {testCountByCompany.find(c => c.companyId === company.id)?.count || 0} testes
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Add New Company */}
              <div className="border-t border-slate-600 pt-4">
                <h3 className="text-sm font-semibold text-white mb-3">Adicionar Empresa</h3>
                <input
                  type="text"
                  placeholder="Nome da empresa"
                  value={newCompanyName}
                  onChange={(e) => setNewCompanyName(e.target.value)}
                  className="w-full bg-slate-600 text-white px-3 py-2 rounded mb-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Senha"
                  value={newCompanyPassword}
                  onChange={(e) => setNewCompanyPassword(e.target.value)}
                  className="w-full bg-slate-600 text-white px-3 py-2 rounded mb-2 text-sm"
                />
                <Button
                  onClick={handleCreateCompany}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold"
                  size="sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Content - Results */}
          <div className="lg:col-span-3">
            {selectedCompanyId ? (
              <Card className="bg-slate-700/50 border-slate-600 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-white">Resultados dos Testes</h2>
                  <Button
                    onClick={exportToCSV}
                    className="bg-green-600 hover:bg-green-700 text-white"
                    size="sm"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Exportar CSV
                  </Button>
                </div>

                {resultsLoading ? (
                  <p className="text-slate-400">Carregando resultados...</p>
                ) : results.length === 0 ? (
                  <p className="text-slate-400">Nenhum resultado encontrado para esta empresa</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-slate-600">
                          <th className="text-left py-3 px-4 text-slate-300">Nome</th>
                          <th className="text-left py-3 px-4 text-slate-300">Email</th>
                          <th className="text-left py-3 px-4 text-slate-300">Telefone</th>
                          <th className="text-left py-3 px-4 text-slate-300">Perfil</th>
                          <th className="text-left py-3 px-4 text-slate-300">Comunicações</th>
                          <th className="text-left py-3 px-4 text-slate-300">Data</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.map((result) => (
                          <tr key={result.id} className="border-b border-slate-600 hover:bg-slate-600/30">
                            <td className="py-3 px-4 text-slate-200">{result.name}</td>
                            <td className="py-3 px-4 text-slate-200">{result.email}</td>
                            <td className="py-3 px-4 text-slate-200">{result.phone}</td>
                            <td className="py-3 px-4">
                              <span className="bg-amber-500/20 text-amber-300 px-3 py-1 rounded text-xs font-semibold">
                                {result.riasecProfile}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              {result.acceptedCommunications ? (
                                <span className="text-green-400">✓ Sim</span>
                              ) : (
                                <span className="text-slate-400">✗ Não</span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-slate-400">
                              {new Date(result.createdAt).toLocaleDateString('pt-BR')}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Company Password Display */}
                <div className="mt-6 p-4 bg-slate-600/30 rounded border border-slate-600">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Senha da Empresa</p>
                      <p className="text-white font-mono text-lg">
                        {showPassword
                          ? companies.find((c) => c.id === selectedCompanyId)?.password
                          : '••••••••••••••••'}
                      </p>
                    </div>
                    <button
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-slate-400 hover:text-white"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="bg-slate-700/50 border-slate-600 p-12 text-center">
                <p className="text-slate-400 text-lg">Selecione uma empresa para visualizar os resultados</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
