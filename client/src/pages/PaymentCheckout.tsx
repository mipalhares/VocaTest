import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Check, AlertCircle, Mail } from 'lucide-react';
import { useLocation } from 'wouter';

interface FormData {
  companyName: string;
  email: string;
  phone: string;
  cnpj: string;
  sector: string;
  employees: string;
  planId: number;
  planName: string;
  planPrice: number;
  bankAccount: string;
  bankCode: string;
  accountHolder: string;
}

export default function PaymentCheckout() {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState<FormData>({
    companyName: '',
    email: '',
    phone: '',
    cnpj: '',
    sector: '',
    employees: '',
    planId: 0,
    planName: '',
    planPrice: 0,
    bankAccount: '',
    bankCode: '',
    accountHolder: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Recuperar dados do plano selecionado
  useEffect(() => {
    const selectedPlan = localStorage.getItem('selectedPlan');
    if (selectedPlan) {
      const planId = parseInt(selectedPlan);
      const plans = [
        { id: 1, name: 'Starter', price: 250 },
        { id: 2, name: 'Pro', price: 500 },
      ];
      const plan = plans.find(p => p.id === planId);
      if (plan) {
        setFormData(prev => ({
          ...prev,
          planId: plan.id,
          planName: plan.name,
          planPrice: plan.price,
        }));
      }
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: Enviar dados para backend/API
      // Por enquanto, simulando sucesso
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Salvar dados no localStorage para admin ver
      const paymentRequest = {
        ...formData,
        status: 'pending',
        createdAt: new Date().toISOString(),
        id: Date.now(),
      };
      
      const existingRequests = JSON.parse(localStorage.getItem('paymentRequests') || '[]');
      existingRequests.push(paymentRequest);
      localStorage.setItem('paymentRequests', JSON.stringify(existingRequests));
      
      setSubmitSuccess(true);
    } catch (error) {
      console.error('Erro ao enviar solicitação:', error);
      alert('Erro ao processar solicitação. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 flex items-center justify-center">
        <div className="container max-w-2xl">
          <Card className="bg-slate-800 border-slate-700 p-12 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center">
                <Check className="w-10 h-10 text-emerald-400" />
              </div>
            </div>
            
            <h1 className="text-3xl font-bold text-white mb-4">Solicitação Enviada com Sucesso!</h1>
            
            <p className="text-slate-300 mb-8">
              Sua solicitação de pagamento foi recebida. Você receberá um email em breve com os dados bancários para transferência.
            </p>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6 mb-8 text-left">
              <h3 className="font-semibold text-blue-300 mb-4">Próximos Passos:</h3>
              <ol className="space-y-3 text-blue-200 text-sm">
                <li className="flex gap-3">
                  <span className="font-bold">1.</span>
                  <span>Você receberá um email com os dados bancários para transferência</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold">2.</span>
                  <span>Realize a transferência bancária do valor: <strong>R$ {formData.planPrice}</strong></span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold">3.</span>
                  <span>Após confirmarmos o pagamento, você receberá um código de acesso para sua empresa</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold">4.</span>
                  <span>Use o código para cadastrar sua empresa e começar a aplicar testes</span>
                </li>
              </ol>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mb-8 flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="text-left">
                <p className="text-amber-200 text-sm">
                  <strong>Importante:</strong> Verifique seu email (incluindo spam) para receber os dados bancários. Se não receber em 5 minutos, entre em contato conosco.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => setLocation('/')}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3"
              >
                Voltar à Página Inicial
              </Button>
              <Button
                onClick={() => setLocation('/employee-access')}
                variant="outline"
                className="flex-1 border-slate-600 text-slate-200 hover:bg-slate-800 font-semibold py-3"
              >
                Fazer Teste
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="container max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            onClick={() => setLocation('/plan-selection')}
            variant="ghost"
            className="text-slate-400 hover:text-slate-200 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>

          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Finalizar Pagamento</h1>
            <p className="text-slate-400">Preencha os dados da sua empresa para processar o pagamento</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-800 border-slate-700 p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Dados da Empresa */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Dados da Empresa</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Nome da Empresa *
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
                        placeholder="Sua Empresa LTDA"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
                          placeholder="contato@empresa.com"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Telefone *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
                          placeholder="(11) 99999-9999"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          CNPJ
                        </label>
                        <input
                          type="text"
                          name="cnpj"
                          value={formData.cnpj}
                          onChange={handleInputChange}
                          className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
                          placeholder="00.000.000/0000-00"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Setor
                        </label>
                        <select
                          name="sector"
                          value={formData.sector}
                          onChange={handleInputChange}
                          className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
                        >
                          <option value="">Selecione um setor</option>
                          <option value="tecnologia">Tecnologia</option>
                          <option value="financeiro">Financeiro</option>
                          <option value="saude">Saúde</option>
                          <option value="educacao">Educação</option>
                          <option value="varejo">Varejo</option>
                          <option value="industria">Indústria</option>
                          <option value="outro">Outro</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Número de Funcionários
                      </label>
                      <input
                        type="number"
                        name="employees"
                        value={formData.employees}
                        onChange={handleInputChange}
                        className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
                        placeholder="100"
                      />
                    </div>
                  </div>
                </div>

                {/* Dados Bancários */}
                <div className="border-t border-slate-700 pt-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Dados para Transferência</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Titular da Conta *
                      </label>
                      <input
                        type="text"
                        name="accountHolder"
                        value={formData.accountHolder}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
                        placeholder="Nome completo"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Banco *
                        </label>
                        <input
                          type="text"
                          name="bankCode"
                          value={formData.bankCode}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
                          placeholder="001 (Banco do Brasil)"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Conta Bancária *
                        </label>
                        <input
                          type="text"
                          name="bankAccount"
                          value={formData.bankAccount}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
                          placeholder="12345-6"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="border-t border-slate-700 pt-6">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 disabled:opacity-50"
                  >
                    {isSubmitting ? 'Processando...' : 'Enviar Solicitação de Pagamento'}
                  </Button>
                </div>
              </form>
            </Card>
          </div>

          {/* Summary */}
          <div>
            <Card className="bg-slate-800 border-slate-700 p-6 sticky top-4">
              <h3 className="text-lg font-semibold text-white mb-6">Resumo do Pedido</h3>

              <div className="space-y-4 pb-6 border-b border-slate-700">
                <div className="flex justify-between">
                  <span className="text-slate-400">Plano:</span>
                  <span className="text-white font-semibold">{formData.planName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Testes/mês:</span>
                  <span className="text-white font-semibold">
                    {formData.planId === 1 ? '50' : '150'}
                  </span>
                </div>
              </div>

              <div className="py-6 border-b border-slate-700">
                <div className="flex justify-between items-baseline">
                  <span className="text-slate-400">Total:</span>
                  <span className="text-3xl font-bold text-emerald-400">
                    R$ {formData.planPrice}
                  </span>
                </div>
                <p className="text-slate-500 text-sm mt-2">por mês</p>
              </div>

              <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                <p className="text-blue-300 text-sm">
                  <strong>Após o pagamento:</strong> Você receberá um código de acesso para cadastrar sua empresa e começar a aplicar testes aos seus colaboradores.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
