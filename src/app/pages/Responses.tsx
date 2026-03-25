import { BriefingResponsesList } from '../components/BriefingResponsesList';
import { SupabaseSetup } from '../components/SupabaseSetup';
import { isSupabaseConfigured } from '../lib/supabase';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { ArrowLeft, Lock } from 'lucide-react';
import { Link } from 'react-router';
import { useState, useEffect } from 'react';

// Senha de acesso admin (você pode mudar isso)
const ADMIN_PASSWORD = 'cothy2026';

export function Responses() {
  const [configured, setConfigured] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setConfigured(isSupabaseConfigured());
    // Verifica se já está autenticado na sessão
    const auth = sessionStorage.getItem('admin_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_auth', 'true');
      setError('');
    } else {
      setError('Senha incorreta');
      setPassword('');
    }
  };

  if (!configured) {
    return <SupabaseSetup onConfigured={() => setConfigured(true)} />;
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-black border border-white/10 rounded-lg p-8">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                <Lock className="w-6 h-6 text-white" />
              </div>
            </div>
            
            <h2 className="text-2xl font-bold text-white text-center mb-2">
              Área Administrativa
            </h2>
            <p className="text-white/60 text-center mb-8">
              Digite a senha para acessar as respostas
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite a senha"
                  autoFocus
                />
                {error && <p className="text-sm text-red-500">{error}</p>}
              </div>

              <Button type="submit" className="w-full">
                Acessar
              </Button>

              <Link to="/" className="block text-center">
                <Button type="button" variant="ghost" className="w-full">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar ao Formulário
                </Button>
              </Link>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-12 px-4">
      <div className="max-w-5xl mx-auto mb-6 flex items-center justify-between">
        <Link to="/">
          <Button variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar ao Formulário
          </Button>
        </Link>
        
        <Button 
          variant="ghost" 
          onClick={() => {
            sessionStorage.removeItem('admin_auth');
            setIsAuthenticated(false);
          }}
        >
          Sair
        </Button>
      </div>
      <BriefingResponsesList />
    </div>
  );
}