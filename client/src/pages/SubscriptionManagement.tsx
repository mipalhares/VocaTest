import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Check, X, Clock, DollarSign, Users, Eye, EyeOff } from 'lucide-react';

interface PaymentRequest {
  id: number;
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
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

interface Subscription {
  id: number;
  companyName: string;
  planName: string;
  planPrice: number;
  monthlyTests: number;
  testsUsed: number;
  status: 'active' | 'inactive' | 'expired';
  startDate: string;
  endDate: string;
}

export default function SubscriptionManagement() {
  const [paymentRequests, setPaymentRequests] = useState<PaymentRequest[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [activeTab, setActiveTab] = useState<'pending' | 'subscriptions'>('pending');
  const [selectedRequest, setSelectedRequest] = useState<PaymentRequest | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Carregar solicitações de pagamento do localStorage
    const requests = JSON.parse(localStorage.getItem('paymentRequests') || '[]');
    setPaymentRequests(requests);

    // Carregar subscrições do localStorage
    const subs = JSON.parse(localStorage.getItem('subscriptions') || '[]');
    setSubscriptions(subs);
  }, []);

  const handleApprovePayment = (request: PaymentRequest) => {
    // Atualizar status da solicitação
    const updatedRequests = paymentRequests.map(r =>
      r.id === request.id ? { ...r, status: 'approved' as const } : r
    );
    setPaymentRequests(updatedRequests);
    localStorage.setItem('paymentRequests', JSON.stringify(updatedRequests));

    // Criar nova subscrição
    const newSubscription: Subscription = {
      id: Date.now(),
      companyName: request.companyName,
      planName: request.planName,
      planPrice: request.planPrice,
      monthlyTests: request.planId === 1 ? 50 : 150,
      testsUsed: 0,
      status: 'active',
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    };

    const updatedSubscriptions = [...subscriptions, newSubscription];
    setSubscriptions(updatedSubscriptions);
    localStorage.setItem('subscriptions', JSON.stringify(updatedSubscriptions));

    alert(`Pagamento aprovado! Subscrição ativada para ${request.companyName}`);
    setShowDetails(false);
  };

  const handleRejectPayment = (request: PaymentRequest) => {
    const updatedRequests = paymentRequests.map(r =>
      r.id === request.id ? { ...r, status: 'rejected' as const } : r
    );
    setPaymentRequests(updatedRequests);
    localStorage.setItem('paymentRequests', JSON.stringify(updatedRequests));
    alert(`Pagamento rejeitado para ${request.companyName}`);
    setShowDetails(false);
  };

  const handleCancelSubscription = (subscription: Subscription) => {
    const updatedSubscriptions = subscriptions.map(s =>
      s.id === subscription.id ? { ...s, status: 'inactive' as const } : s
    );
    setSubscriptions(updatedSubscriptions);
    localStorage.setItem('subscriptions', JSON.stringify(updatedSubscriptions));
    alert(`Subscrição cancelada para ${subscription.companyName}`);
  };

  const pendingRequests = paymentRequests.filter(r => r.status === 'pending');
  const approvedRequests = paymentRequests.filter(r => r.status === 'approved');

  const getStatusBadge = (status: string) => {
    const badges: { [key: string]: { bg: string; text: string; icon: React.ReactNode } } = {
      pending: {
        bg: 'bg-yellow-500/20',
        text: 'text-yellow-300',
        icon: <Clock className="w-4 h-4" />,
      },
      approved: {
        bg: 'bg-emerald-500/20',
        text: 'text-emerald-300',
        icon: <Check className="w-4 h-4" />,
      },
      rejected: {
        bg: 'bg-red-500/20',
        text: 'text-red-300',
        icon: <X className="w-4 h-4" />,
      },
      active: {
        bg: 'bg-emerald-500/20',
        text: 'text-emerald-300',
        icon: <Check className="w-4 h-4" />,
      },
      inactive: {
        bg: 'bg-slate-500/20',
        text: 'text-slate-300',
        icon: <X className="w-4 h-4" />,
      },
    };

    const badge = badges[status] || badges.pending;
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${badge.bg} ${badge.text}`}>
        {badge.icon}
        <span className="text-sm font-semibold capitalize">{status}</span>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Tabs */}
      <div className="flex gap-4 border-b border-slate-700">
        <button
          onClick={() => setActiveTab('pending')}
          className={`pb-4 px-4 font-semibold transition-colors ${
            activeTab === 'pending'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-slate-400 hover:text-slate-300'
          }`}
        >
          Solicitações de Pagamento ({pendingRequests.length})
        </button>
        <button
          onClick={() => setActiveTab('subscriptions')}
          className={`pb-4 px-4 font-semibold transition-colors ${
            activeTab === 'subscriptions'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-slate-400 hover:text-slate-300'
          }`}
        >
          Subscrições Ativas ({subscriptions.filter(s => s.status === 'active').length})
        </button>
      </div>

      {/* Pending Payments Tab */}
      {activeTab === 'pending' && (
        <div className="space-y-4">
          {pendingRequests.length === 0 ? (
            <Card className="bg-slate-800 border-slate-700 p-8 text-center">
              <p className="text-slate-400">Nenhuma solicitação de pagamento pendente</p>
            </Card>
          ) : (
            pendingRequests.map(request => (
              <Card key={request.id} className="bg-slate-800 border-slate-700 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-2">{request.companyName}</h3>
                    <div className="flex items-center gap-4 text-sm text-slate-400">
                      <span>{request.email}</span>
                      <span>•</span>
                      <span>{request.phone}</span>
                    </div>
                  </div>
                  {getStatusBadge('pending')}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 py-4 border-t border-b border-slate-700">
                  <div>
                    <p className="text-slate-400 text-sm">Plano</p>
                    <p className="text-white font-semibold">{request.planName}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Valor</p>
                    <p className="text-white font-semibold">R$ {request.planPrice}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Setor</p>
                    <p className="text-white font-semibold capitalize">{request.sector}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Funcionários</p>
                    <p className="text-white font-semibold">{request.employees}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => {
                      setSelectedRequest(request);
                      setShowDetails(true);
                    }}
                    variant="outline"
                    className="border-slate-600 text-slate-200 hover:bg-slate-700"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Ver Detalhes
                  </Button>
                  <Button
                    onClick={() => handleApprovePayment(request)}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Aprovar Pagamento
                  </Button>
                  <Button
                    onClick={() => handleRejectPayment(request)}
                    variant="outline"
                    className="border-red-600 text-red-400 hover:bg-red-500/10"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Rejeitar
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Subscriptions Tab */}
      {activeTab === 'subscriptions' && (
        <div className="space-y-4">
          {subscriptions.length === 0 ? (
            <Card className="bg-slate-800 border-slate-700 p-8 text-center">
              <p className="text-slate-400">Nenhuma subscrição ativa</p>
            </Card>
          ) : (
            subscriptions.map(subscription => (
              <Card
                key={subscription.id}
                className={`border-slate-700 p-6 ${
                  subscription.status === 'active' ? 'bg-slate-800' : 'bg-slate-800/50 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-2">{subscription.companyName}</h3>
                    <p className="text-slate-400 text-sm">
                      Plano: <span className="text-slate-200 font-semibold">{subscription.planName}</span>
                    </p>
                  </div>
                  {getStatusBadge(subscription.status)}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6 py-4 border-t border-b border-slate-700">
                  <div>
                    <p className="text-slate-400 text-sm">Valor/mês</p>
                    <p className="text-white font-semibold">R$ {subscription.planPrice}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Testes/mês</p>
                    <p className="text-white font-semibold">{subscription.monthlyTests}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Usados</p>
                    <p className="text-white font-semibold">{subscription.testsUsed}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Disponíveis</p>
                    <p className="text-emerald-400 font-semibold">
                      {subscription.monthlyTests - subscription.testsUsed}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Progresso</p>
                    <div className="w-full bg-slate-700 rounded-full h-2 mt-1">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{
                          width: `${(subscription.testsUsed / subscription.monthlyTests) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-400">
                    Válida até: <span className="text-slate-200 font-semibold">
                      {new Date(subscription.endDate).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  {subscription.status === 'active' && (
                    <Button
                      onClick={() => handleCancelSubscription(subscription)}
                      variant="outline"
                      className="border-red-600 text-red-400 hover:bg-red-500/10"
                      size="sm"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancelar
                    </Button>
                  )}
                </div>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Details Modal */}
      {showDetails && selectedRequest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-slate-800 border-slate-700 max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Detalhes da Solicitação</h2>
                <button
                  onClick={() => setShowDetails(false)}
                  className="text-slate-400 hover:text-slate-200"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-white mb-3">Dados da Empresa</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-400">Nome</p>
                      <p className="text-white">{selectedRequest.companyName}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">CNPJ</p>
                      <p className="text-white">{selectedRequest.cnpj}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Email</p>
                      <p className="text-white">{selectedRequest.email}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Telefone</p>
                      <p className="text-white">{selectedRequest.phone}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Setor</p>
                      <p className="text-white capitalize">{selectedRequest.sector}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Funcionários</p>
                      <p className="text-white">{selectedRequest.employees}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-700 pt-6">
                  <h3 className="font-semibold text-white mb-3">Dados Bancários</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-400">Titular</p>
                      <p className="text-white">{selectedRequest.accountHolder}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Banco</p>
                      <p className="text-white">{selectedRequest.bankCode}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-slate-400">Conta</p>
                      <p className="text-white">{selectedRequest.bankAccount}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-700 pt-6">
                  <h3 className="font-semibold text-white mb-3">Plano</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-400">Plano</p>
                      <p className="text-white">{selectedRequest.planName}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Valor</p>
                      <p className="text-white">R$ {selectedRequest.planPrice}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-8 pt-6 border-t border-slate-700">
                <Button
                  onClick={() => setShowDetails(false)}
                  variant="outline"
                  className="flex-1 border-slate-600 text-slate-200 hover:bg-slate-700"
                >
                  Fechar
                </Button>
                <Button
                  onClick={() => handleApprovePayment(selectedRequest)}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
                >
                  Aprovar Pagamento
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
