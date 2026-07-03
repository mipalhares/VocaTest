import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, Plus, Eye, EyeOff } from 'lucide-react';
import { trpc } from '@/lib/trpc';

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
      // Refetch companies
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Painel Admin - Teste Vocacional</h1>
          <p className="text-slate-400">Gerenciar empresas parceiras e visualizar resultados dos testes</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Companies */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-700/50 border-slate-600 p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Empresas Parceiras</h2>

              {companiesLoading ? (
                <p className="text-slate-400">Carregando...</p>
              ) : (
                <div className="space-y-2 mb-6">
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
                      <div className="text-xs opacity-75">ID: {company.id}</div>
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
