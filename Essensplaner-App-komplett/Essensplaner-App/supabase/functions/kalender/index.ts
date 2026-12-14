// Essensplaner – Kalender-Abo (Supabase Edge Function „kalender“)
// Liefert die Erinnerungen der geplanten Wochen als Kalender (.ics).
// Aufruf: https://<projekt>.supabase.co/functions/v1/kalender?k=<geheimer Schlüssel>
import { createClient } from 'npm:@supabase/supabase-js@2';

Deno.serve(async (req) => {
  const k = new URL(req.url).searchParams.get('k') || '';
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: tok } = await sb.from('app_settings').select('value').eq('key', 'cal_token').maybeSingle();
  if (!tok || !k || k !== tok.value) return new Response('Nicht erlaubt', { status: 403 });

  const from = new Date(Date.now() - 14 * 86400000).toISOString().slice(0, 10);
  const { data: plans } = await sb.from('week_plans').select('week_start, data').gte('week_start', from);

  const esc = (t: string) => String(t ?? '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Essensplaner//DE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'X-WR-CALNAME:Essensplaner', 'REFRESH-INTERVAL;VALUE=DURATION:PT1H', 'X-PUBLISHED-TTL:PT1H'];
  for (const p of plans || []) {
    for (const e of (p.data?.cal || [])) {
      out.push('BEGIN:VEVENT', `UID:${e.uid}`, `DTSTAMP:${stamp}`, `DTSTART:${e.s}`, `DTEND:${e.e}`,
        `SUMMARY:${esc(e.t)}`, `DESCRIPTION:${esc(e.d)}`,
        'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(e.t)}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT');
    }
  }
  out.push('END:VCALENDAR');
  return new Response(out.join('\r\n'), {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8', 'Cache-Control': 'no-cache', 'Content-Disposition': 'inline; filename="essensplaner.ics"' },
  });
});
