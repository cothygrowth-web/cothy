import { Outlet, Link, useLocation } from 'react-router';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs';
import { FileText, ListChecks } from 'lucide-react';

export function Root() {
  const location = useLocation();

  return (
    <div className="min-h-screen">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl">Briefing de Identidade Visual</h1>
            <Tabs value={location.pathname === '/responses' ? 'responses' : 'form'}>
              <TabsList>
                <Link to="/">
                  <TabsTrigger value="form" className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Formulário
                  </TabsTrigger>
                </Link>
                <Link to="/responses">
                  <TabsTrigger value="responses" className="flex items-center gap-2">
                    <ListChecks className="w-4 h-4" />
                    Briefings
                  </TabsTrigger>
                </Link>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}