'use client';

import { useEffect, useState } from 'react';
import { Loader2, Printer, Save } from 'lucide-react';
import { api } from './api';
import { AdminButton, Field, Spinner } from './ui';

const FALLBACK_COUNT = 20;

export default function TablesTab() {
  const [count, setCount] = useState(FALLBACK_COUNT);
  const [draft, setDraft] = useState(String(FALLBACK_COUNT));
  const [origin, setOrigin] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setOrigin(window.location.origin);
    api<{ content: Record<string, string> }>('/api/admin/content')
      .then((data) => {
        const stored = Number(data.content.table_count);
        const next =
          Number.isInteger(stored) && stored > 0 && stored <= 60 ? stored : FALLBACK_COUNT;
        setCount(next);
        setDraft(String(next));
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Could not load tables.'))
      .finally(() => setLoading(false));
  }, []);

  const save = async () => {
    const next = Number(draft);
    if (!Number.isInteger(next) || next < 1 || next > 60) {
      setError('Masa sayısı 1 ile 60 arasında olmalı.');
      return;
    }
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      await api('/api/admin/content', { method: 'PUT', body: { table_count: String(next) } });
      setCount(next);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save.');
    } finally {
      setSaving(false);
    }
  };

  const print = () => {
    const tables = Array.from({ length: count }, (_, index) => index + 1);
    const cards = tables
      .map(
        (masa) => `<figure>
          <img src="${origin}/api/tables/qr?masa=${masa}" alt="Masa ${masa}" />
          <figcaption>Masa ${masa}</figcaption>
          <p>Menü için QR kodu okutun</p>
        </figure>`,
      )
      .join('');
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(`<!doctype html><html lang="tr"><head><meta charset="utf-8" />
      <title>MEKAN 76 · Masa QR kodları</title>
      <style>
        *{box-sizing:border-box}
        body{margin:0;padding:24px;font-family:Georgia,serif;color:#1b1712}
        h1{font-size:16px;letter-spacing:.28em;text-transform:uppercase;margin:0 0 18px}
        .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
        figure{margin:0;padding:14px;border:1px solid #d8cfc0;border-radius:14px;text-align:center;break-inside:avoid}
        img{width:100%;max-width:210px;display:block;margin:0 auto}
        figcaption{margin-top:8px;font-size:20px;font-weight:600}
        p{margin:2px 0 0;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#7a6a55}
      </style></head><body>
      <h1>MEKAN 76 · Kafe Nargile</h1>
      <div class="grid">${cards}</div>
      </body></html>`);
    win.document.close();
    window.setTimeout(() => win.print(), 900);
  };

  if (loading) return <Spinner label="Loading tables" />;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-cream">Tables</h1>
          <p className="mt-1 max-w-xl text-sm text-beige">
            Her masa için bir QR kodu — misafir okuttuğunda menü, masa numarasıyla açılır ve
            sipariş masaya düşer.
          </p>
        </div>
        <div className="flex items-end gap-2">
          <Field label="Masa sayısı" className="w-24">
            <input
              type="number"
              min={1}
              max={60}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="field mt-1"
            />
          </Field>
          <AdminButton onClick={save} disabled={saving} variant="outline">
            {saving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
            {saving ? 'Saving' : saved ? 'Saved' : 'Save'}
          </AdminButton>
          <AdminButton onClick={print}>
            <Printer size={13} /> Yazdır
          </AdminButton>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-cream"
        >
          {error}
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: count }, (_, index) => index + 1).map((masa) => (
          <article
            key={masa}
            className="rounded-xl2 border border-gold/15 bg-wine/30 p-4 text-center"
          >
            <div className="rounded-xl bg-cream p-2">
              <img
                src={`/api/tables/qr?masa=${masa}`}
                alt={`Masa ${masa} menü QR kodu`}
                className="mx-auto block h-auto w-full max-w-[200px]"
                loading="lazy"
              />
            </div>
            <p className="mt-3 font-display text-lg text-cream">Masa {masa}</p>
            <p className="text-[10px] uppercase tracking-[0.16em] text-beige/50">
              /menu?masa={masa}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
