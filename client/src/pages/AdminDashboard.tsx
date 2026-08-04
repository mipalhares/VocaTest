import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, Plus, Eye, EyeOff, BarChart3, Users, TrendingUp, CheckCircle } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import SubscriptionManagement from './SubscriptionManagement';

export default function AdminDashboard() {
  const [selectedCompanyId, setSelectedCompanyId] = useState<number | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'subscriptions'>('dashboard');
  const [newCompanyName, setNewCompanyName] = useState('');
  const [newCompanyPassword, setNewCompanyPassword] = useState('');
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [showGeneratedPassword, setShowGeneratedPassword] = useState(false);
  const [showCompanyPassword, setShowCompanyPassword] = useState<{[key: number]: boolean}>({});

  // Queries
  const { data: companies = [], isLoading: companiesLoading } = trpc.admin.getCompanies.useQuery();
  const { data: results = [], isLoading: resultsLoading } = trpc.admin.getCompanyResults.useQuery(
    { companyId: selectedCompanyId || 0 },
    { enabled: !!selectedCompanyId }
  );

  // Analytics queries
  const { data: testCountByCompany = [] } = trpc.admin.getTestCountByCompany.useQuery();
  const { data: conversionStats = { total: 0, acceptedCommunications: 0, acceptedLGPD: 0 } } = trpc.admin.getConversionStats.useQuery();
  const { data: whatsappClicksByCompany = 0 } = trpc.admin.getWhatsappClicksByCompany.useQuery(
    { companyId: selectedCompanyId || 0 },
    { enabled: !!selectedCompanyId }
  );

  // Mutations
  const createCompanyMutation = trpc.admin.createCompany.useMutation();

  const generatePassword = () => {
    // Gerar senha legível: 8 caracteres alfanuméricos
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let password = '';
    for (let i = 0; i < 8; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setGeneratedPassword(password);
    setNewCompanyPassword(password);
  };

  const handleCreateCompany = async () => {
    if (!newCompanyName || !newCompanyPassword) return;
    try {
      await createCompanyMutation.mutateAsync({
        name: newCompanyName,
        password: newCompanyPassword,
      });
      alert(`✅ Empresa "${newCompanyName}" criada com sucesso!\n\nSenha: ${newCompanyPassword}\n\nGuarde esta senha em local seguro.`);
      setNewCompanyName('');
      setNewCompanyPassword('');
      setGeneratedPassword('');
    } catch (error) {
      console.error('Error creating company:', error);
      alert('❌ Erro ao criar empresa. Tente novamente.');
    }
  };

  const exportToCSV = (companyId?: number) => {
    const dataToExport = companyId ? results : results;
    if (dataToExport.length === 0) return;

    const selectedCompany = companies.find(c => c.id === (companyId || selectedCompanyId));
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
      'Chamou WhatsApp',
      'Data',
    ];

    const rows = dataToExport.map((result) => {
      const scores = typeof result.scores === 'string' ? JSON.parse(result.scores) : result.scores;
      return [
        result.name,
        result.email,
        result.phone,
        result.ageRange,
        result.education,
        result.employment,
        result.vocaInterestProfile,
        scores.R || 0,
        scores.I || 0,
        scores.A || 0,
        scores.S || 0,
        scores.E || 0,
        scores.C || 0,
        result.acceptedLGPD ? 'Sim' : 'Não',
        result.acceptedCommunications ? 'Sim' : 'Não',
        result.whatsappClicked ? 'Sim' : 'Não',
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
    const fileName = selectedCompany 
      ? `resultados-${selectedCompany.name}-${new Date().toISOString().split('T')[0]}.csv`
      : `resultados-${new Date().toISOString().split('T')[0]}.csv`;
    link.setAttribute('download', fileName);
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Painel Administrativo</h1>
          <p className="text-slate-400">Gerenciar empresas e visualizar dados dos testes</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-slate-700 mb-8">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`pb-4 px-4 font-semibold transition-colors ${
              activeTab === 'dashboard'
                ? 'text-blue-400 border-b-2 border-blue-400'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('subscriptions')}
            className={`pb-4 px-4 font-semibold transition-colors ${
              activeTab === 'subscriptions'
                ? 'text-blue-400 border-b-2 border-blue-400'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            Gerenciar Subscrições
          </button>
        </div>

        {/* Subscriptions Tab */}
        {activeTab === 'subscriptions' && (
          <SubscriptionManagement />
        )}

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
        <>
        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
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
                <p className="text-slate-400 text-sm">Aceitaram Comunicações</p>
                <p className="text-3xl font-bold text-white">{conversionStats.acceptedCommunications}</p>
              </div>
              <TrendingUp className="w-12 h-12 text-green-500 opacity-50" />
            </div>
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
                  {companies.map((company) => {
                    const testCount = testCountByCompany.find(c => c.companyId === company.id)?.count || 0;
                    return (
                      <div key={company.id} className="space-y-2">
                        <button
                          onClick={() => setSelectedCompanyId(company.id)}
                          className={`w-full text-left p-3 rounded-lg transition ${
                            selectedCompanyId === company.id
                              ? 'bg-amber-500 text-slate-900 font-semibold'
                              : 'bg-slate-600/50 text-slate-200 hover:bg-slate-600'
                          }`}
                        >
                          <div className="font-semibold">{company.name}</div>
                          <div className="text-xs opacity-75">
                            {testCount} testes
                          </div>
                        </button>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => setShowCompanyPassword(prev => ({ ...prev, [company.id]: !prev[company.id] }))}
                            size="sm"
                            variant="outline"
                            className="flex-1 text-xs h-8"
                            title="Ver senha da empresa"
                          >
                            {showCompanyPassword[company.id] ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                          </Button>
                          {testCount > 0 && (
                            <Button
                              onClick={() => {
                                setSelectedCompanyId(company.id);
                                setTimeout(() => exportToCSV(company.id), 100);
                              }}
                              size="sm"
                              variant="outline"
                              className="flex-1 text-xs h-8"
                            >
                              <Download className="w-3 h-3 mr-1" />
                              CSV
                            </Button>
                          )}
                        </div>
                        {showCompanyPassword[company.id] && (
                          <div className="bg-slate-600/30 p-2 rounded text-xs text-slate-200 break-all font-mono">
                            <span className="text-slate-400">Senha: </span>{company.password}
                          </div>
                        )}
                      </div>
                    );
                  })}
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
                <div className="mb-2">
                  <div className="flex gap-2 mb-2">
                    <input
                      type={showGeneratedPassword ? 'text' : 'password'}
                      placeholder="Senha (gerada automaticamente)"
                      value={newCompanyPassword}
                      readOnly
                      className="flex-1 bg-slate-600 text-white px-3 py-2 rounded text-sm"
                    />
                    <Button
                      onClick={() => setShowGeneratedPassword(!showGeneratedPassword)}
                      size="sm"
                      variant="outline"
                      className="h-9 px-3"
                    >
                      {showGeneratedPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                  <Button
                    onClick={generatePassword}
                    variant="outline"
                    className="w-full text-xs h-8 mb-2"
                  >
                    Gerar Senha
                  </Button>
                </div>
                <Button
                  onClick={handleCreateCompany}
                  disabled={!newCompanyName || !newCompanyPassword}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold text-sm h-9 disabled:opacity-50"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Adicionar
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Content - Results */}
          <div className="lg:col-span-3">
            {selectedCompanyId ? (
              <Card className="bg-slate-700/50 border-slate-600 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-white">Dados da Empresa</h2>
                    <p className="text-sm text-slate-400 mt-1">{results.length} testes | {whatsappClicksByCompany} chamaram no WhatsApp</p>
                  </div>
                  <Button
                    onClick={() => exportToCSV()}
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Baixar Planilha
                  </Button>
                </div>

                {resultsLoading ? (
                  <p className="text-slate-400">Carregando dados...</p>
                ) : results.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-slate-600">
                          <th className="text-left p-3 text-slate-300">Nome</th>
                          <th className="text-left p-3 text-slate-300">Email</th>
                          <th className="text-left p-3 text-slate-300">Telefone</th>
                          <th className="text-left p-3 text-slate-300">Tipo</th>
                          <th className="text-left p-3 text-slate-300">Perfil</th>
                          <th className="text-left p-3 text-slate-300">WhatsApp</th>
                          <th className="text-left p-3 text-slate-300">Data</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.map((result) => (
                          <tr key={result.id} className="border-b border-slate-700 hover:bg-slate-600/30">
                            <td className="p-3 text-slate-200">{result.name}</td>
                            <td className="p-3 text-slate-200">{result.email}</td>
                            <td className="p-3 text-slate-200">{result.phone}</td>
                            <td className="p-3">
                              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                result.testType === 'talentview' 
                                  ? 'bg-blue-500/20 text-blue-300' 
                                  : 'bg-amber-500/20 text-amber-300'
                              }`}>
                                {result.testType === 'talentview' ? 'Talentview 3D' : 'RIASEC'}
                              </span>
                            </td>
                            <td className="p-3 text-amber-400 font-semibold">{result.testType === 'talentview' ? result.vocaSkillsProfile : result.vocaInterestProfile}</td>
                            <td className="p-3">
                              {result.whatsappClicked ? (
                                <span className="text-green-400">✓ Sim</span>
                              ) : (
                                <span className="text-slate-400">-</span>
                              )}
                            </td>
                            <td className="p-3 text-slate-400">
                              {new Date(result.createdAt).toLocaleDateString('pt-BR')}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-slate-400 text-center py-8">Nenhum dado coletado ainda</p>
                )}
              </Card>
            ) : (
              <Card className="bg-slate-700/50 border-slate-600 p-12 text-center">
                <p className="text-slate-400 text-lg">Selecione uma empresa para visualizar os dados</p>
              </Card>
            )}
          </div>
        </div>
        </>
        )}
      </div>
    </div>
  );
}
