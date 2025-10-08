// app/eventos/page.tsx  (ou app/page.tsx)
import { supabaseServer } from '@/lib/supabaseServer';

const fmt = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Sao_Paulo', // fixa o fuso e evita divergência
  day: '2-digit',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

export default async function PageEventos() {
  const { data, error } = await supabaseServer
    .from('events')
    .select('id, title, city, starts_at, price_display, source')
    .order('starts_at', { ascending: true })
    .limit(10);

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-4">Eventos (preview)</h1>
      {data?.length ? (
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.map((event) => (
            <li key={event.id} className="bg-white rounded-2xl shadow-sm border p-4">
              <h2 className="font-semibold text-lg">{event.title}</h2>
              <p className="text-sm text-gray-600">{event.city || 'Local não informado'}</p>
              <p className="text-sm text-gray-500" suppressHydrationWarning>
                {fmt.format(new Date(event.starts_at))}
              </p>
              {event.price_display && <p className="text-sm mt-1">💸 {event.price_display}</p>}
              {event.source && <p className="text-xs text-gray-400 mt-2">Fonte: {event.source}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500 mt-4">Nenhum evento encontrado.</p>
      )}
    </main>
  );
}
