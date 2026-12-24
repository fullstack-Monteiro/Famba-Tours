import { useState } from 'react';
import { LogIn, AlertCircle } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: (token: string) => void;
}

export function AdminLogin({ onLoginSuccess }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validação básica
    if (!email || !password) {
      setError('Email e senha são obrigatórios');
      setLoading(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Email inválido');
      setLoading(false);
      return;
    }

    try {
      // TODO: Implementar autenticação com Firebase
      // Por enquanto, apenas armazenar localmente (apenas para desenvolvimento)
      if (email === 'admin@fambatours.com' && password === 'admin123') {
        const token = btoa(`${email}:${password}`);
        localStorage.setItem('adminToken', token);
        localStorage.setItem('adminEmail', email);
        onLoginSuccess(token);
      } else {
        setError('Email ou senha incorretos');
      }
    } catch (err) {
      setError('Erro ao fazer login. Tente novamente.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#132B27] to-[#0A5A2C] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold text-white mb-2">
            <span className="text-[#E7B34C]">Famba Tours</span>
          </h1>
          <p className="text-white/80 text-sm">Painel Administrativo</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Título */}
          <h2 className="text-2xl font-bold text-[#132B27] mb-1">
            Bem-vindo
          </h2>
          <p className="text-[#4B5F5A] text-sm mb-6">
            Entre com suas credenciais de administrador
          </p>

          {/* Erro */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#132B27] mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full px-4 py-3 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B] focus:border-transparent"
                disabled={loading}
              />
            </div>

            {/* Senha */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#132B27] mb-2">
                Senha
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B] focus:border-transparent"
                disabled={loading}
              />
            </div>

            {/* Botão */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#3E7F5B] text-white font-semibold py-3 rounded-lg hover:bg-[#316649] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          {/* Dica de desenvolvimento */}
          <div className="mt-6 pt-6 border-t border-[#DCE5E1]">
            <p className="text-xs text-[#4B5F5A] text-center">
              <strong>Dev:</strong> admin@fambatours.com / admin123
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-white/60 text-xs mt-6">
          © 2026 Famba Tours - Sistema Administrativo
        </p>
      </div>
    </div>
  );
}
