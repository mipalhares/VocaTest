import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Building2, Mail, Phone, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';

export default function EnterpriseSignup() {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    phone: '',
    cnpj: '',
    sector: '',
    employees: '',
    adminEmail: '',
    adminPassword: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.companyName.trim()) newErrors.companyName = 'Nome da empresa é obrigatório';
    if (!formData.email.trim()) newErrors.email = 'Email é obrigatório';
    if (!formData.phone.trim()) newErrors.phone = 'Telefone é obrigatório';
    if (!formData.adminEmail.trim()) newErrors.adminEmail = 'Email do admin é obrigatório';
    if (!formData.adminPassword.trim()) newErrors.adminPassword = 'Senha é obrigatória';
    if (formData.adminPassword.length < 6) newErrors.adminPassword = 'Senha deve ter no mínimo 6 caracteres';
    if (formData.adminPassword !== formData.confirmPassword) newErrors.confirmPassword = 'Senhas não conferem';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      // TODO: Implementar chamada tRPC para criar empresa
      setSuccessMessage('✅ Empresa cadastrada com sucesso! Redirecionando...');
      setTimeout(() => {
        setLocation('/enterprise-dashboard');
      }, 2000);
    } catch (error) {
      setErrors({ submit: 'Erro ao cadastrar empresa. Tente novamente.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="container max-w-2xl mx-auto">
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
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center">
                <Building2 className="w-8 h-8 text-amber-400" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Cadastro de Empresa</h1>
            <p className="text-slate-400">Crie sua conta para gerenciar testes de seus colaboradores</p>
          </div>

          {successMessage && (
            <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
              <p className="text-green-300">{successMessage}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Informações da Empresa */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Informações da Empresa</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Nome da Empresa *
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-amber-500 focus:outline-none"
                    placeholder="Sua Empresa Ltda"
                  />
                  {errors.companyName && <p className="text-red-400 text-sm mt-1">{errors.companyName}</p>}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-2">
                      Email da Empresa *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-amber-500 focus:outline-none"
                      placeholder="empresa@example.com"
                    />
                    {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-2">
                      Telefone *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-amber-500 focus:outline-none"
                      placeholder="(11) 99999-9999"
                    />
                    {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-2">
                      CNPJ
                    </label>
                    <input
                      type="text"
                      value={formData.cnpj}
                      onChange={(e) => setFormData({ ...formData, cnpj: e.target.value })}
                      className="w-full bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-amber-500 focus:outline-none"
                      placeholder="00.000.000/0000-00"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-2">
                      Setor
                    </label>
                    <input
                      type="text"
                      value={formData.sector}
                      onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                      className="w-full bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-amber-500 focus:outline-none"
                      placeholder="Tecnologia"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-2">
                      Nº de Funcionários
                    </label>
                    <input
                      type="number"
                      value={formData.employees}
                      onChange={(e) => setFormData({ ...formData, employees: e.target.value })}
                      className="w-full bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-amber-500 focus:outline-none"
                      placeholder="50"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Credenciais de Admin */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Credenciais de Acesso</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Email do Admin *
                  </label>
                  <input
                    type="email"
                    value={formData.adminEmail}
                    onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
                    className="w-full bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-amber-500 focus:outline-none"
                    placeholder="admin@empresa.com"
                  />
                  {errors.adminEmail && <p className="text-red-400 text-sm mt-1">{errors.adminEmail}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Senha *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.adminPassword}
                      onChange={(e) => setFormData({ ...formData, adminPassword: e.target.value })}
                      className="w-full bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-amber-500 focus:outline-none pr-10"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.adminPassword && <p className="text-red-400 text-sm mt-1">{errors.adminPassword}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Confirmar Senha *
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className="w-full bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-amber-500 focus:outline-none pr-10"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-200"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="text-red-400 text-sm mt-1">{errors.confirmPassword}</p>}
                </div>
              </div>
            </div>

            {errors.submit && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                <p className="text-red-300">{errors.submit}</p>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold py-3 disabled:opacity-50"
            >
              {isLoading ? 'Cadastrando...' : 'Cadastrar Empresa'}
            </Button>

            <p className="text-center text-slate-400 text-sm">
              Já tem uma conta?{' '}
              <button
                type="button"
                onClick={() => setLocation('/enterprise-login')}
                className="text-amber-400 hover:text-amber-300 font-semibold"
              >
                Faça login
              </button>
            </p>
          </form>
        </Card>
      </div>
    </div>
  );
}
