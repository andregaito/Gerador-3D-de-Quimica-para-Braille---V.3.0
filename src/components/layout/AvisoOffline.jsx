import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

/** Faixa discreta quando a internet cai: o site continua funcionando com o que já foi carregado. */
const AvisoOffline = () => {
  const [offline, setOffline] = useState(() => typeof navigator !== 'undefined' && navigator.onLine === false);
  useEffect(() => {
    const on = () => setOffline(false);
    const off = () => setOffline(true);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);
  if (!offline) return null;
  return (
    <div role="status" className="bg-amber-100 text-amber-950 border-b border-amber-300 px-4 py-2 text-sm flex items-center justify-center gap-2 text-center">
      <WifiOff className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
      Você está sem internet. O gerador continua funcionando com o que já foi carregado; downloads de arquivos prontos (3MF) precisam de conexão.
    </div>
  );
};

export default AvisoOffline;
