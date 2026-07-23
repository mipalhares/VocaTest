import { useState } from 'react';
import EnterpriseTestSelection from '@/components/EnterpriseTestSelection';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Users, Code, ArrowLeft, AlertCircle } from 'lucide-react';
import { useLocation } from 'wouter';

export default function EmployeeAccess() {
  const [, setLocation] = useLocation();
  const [accessCode, setAccessCode] = useState('');
  const [employeeEmail, setEmployeeEmail] = useState('');
  const [employeeName, setEmployeeName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showTestSelection, setShowTestSelection] = useState(false);
  const [employeeData, setEmployeeData] = useState<{ accessCode: string; employeeEmail: string; employeeName: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!accessCode.trim()) {
      setError('Código de acesso é obrigatório');
      return;
    }
    if (!employeeEmail.trim()) {
      setError('Email é obrigatório');
      return;
    }
    if (!employeeName.trim()) {
      setError('Nome é obrigatório');
      return;
    }

    setIsLoading(true);
    try {
      // TODO: Validar código de acesso e salvar dados do colaborador
      // Mostrar seleção de testes
      setEmployeeData({
        accessCode,
        employeeEmail,
        employeeName,
      });
      setShowTestSelection(true);
    } catch (err) {
      setError('Erro ao validar código. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectTest = (testType: 'riasec' | 'talentview' | 'disc') => {
    if (employeeData) {
      localStorage.setItem('employeeData', JSON.stringify({
        ...employeeData,
        testType,
      }));
      setLocation('/employee-test');
    }
  };

  if (showTestSelection && employeeData) {
    return (
      <EnterpriseTestSelection
        onSelectTest={handleSelectTest}
        onBack={() => setShowTestSelection(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="container max-w-md mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            onClick={() => setLocation('/')}
            variant="ghost"
            className="text-slate-400 hover:text-slate-200 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>

        {/* Main Card */}
        <Card className="bg-slate-800 border-slate-700 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-blue-400" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Acesso de Colaborador</h1>
            <p className="text-slate-400">Faça seu teste vocacional</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            )}

            {/* Access Code */}
            <div>
              <label htmlFor="accessCode" className="block text-sm font-medium text-slate-200 mb-2">
                Código de Acesso *
              </label>
              <div className="relative">
                <Code className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input
                  id="accessCode"
                  type="text"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                  placeholder="Ex: ABC12345"
                  className="w-full bg-slate-600 text-white px-4 py-3 pl-10 rounded-lg border border-slate-500 focus:border-blue-500 focus:outline-none uppercase"
                  disabled={isLoading}
                />
              </div>
              <p className="text-slate-400 text-xs mt-2">
                Código fornecido pela sua empresa
              </p>
            </div>

            {/* Employee Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-200 mb-2">
                Nome Completo *
              </label>
              <input
                id="name"
                type="text"
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
                placeholder="Seu nome completo"
                className="w-full bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-blue-500 focus:outline-none"
                disabled={isLoading}
              />
            </div>

            {/* Employee Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-200 mb-2">
                Email *
              </label>
              <input
                id="email"
                type="email"
                value={employeeEmail}
                onChange={(e) => setEmployeeEmail(e.target.value)}
                placeholder="seu.email@empresa.com"
                className="w-full bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-blue-500 focus:outline-none"
                disabled={isLoading}
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading || !accessCode || !employeeEmail || !employeeName}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 disabled:opacity-50"
            >
              {isLoading ? 'Validando...' : 'Próximo'}
            </Button>
          </form>

          {/* Info Box */}
          <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <p className="text-blue-300 text-sm">
              <strong>💡 Dica:</strong> Se você não tem um código de acesso, entre em contato com o RH da sua empresa.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
