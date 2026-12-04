import { NextResponse } from 'next/server';
import QRCode from 'qrcode';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const masa = Number(url.searchParams.get('masa'));

  if (!Number.isInteger(masa) || masa < 1 || masa > 999) {
    return NextResponse.json({ error: 'Geçersiz masa numarası.' }, { status: 400 });
  }

  const host =
    request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? url.host;
  const proto =
    request.headers.get('x-forwarded-proto') ??
    (/^(localhost|127\.)/.test(host) ? 'http' : 'https');
  const target = `${proto}://${host}/menu?masa=${masa}`;

  const svg = await QRCode.toString(target, {
    type: 'svg',
    margin: 1,
    width: 320,
    color: { dark: '#12100c', light: '#ffffff' },
  });

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
