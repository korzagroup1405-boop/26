import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import AuthShell from '@/components/AuthShell';
import LoginForm from '@/components/auth/LoginForm';
import { getSession } from '@/lib/auth';
import { LOUNGE_IMAGE } from '@/lib/data';

export const metadata: Metadata = { title: 'Giriş' };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const session = await getSession();
  if (session) redirect(session.role === 'ADMIN' ? '/admin' : '/account');
  const { next } = await searchParams;

  return (
    <AuthShell
      image={LOUNGE_IMAGE}
      eyebrow="Tekrar hoş geldiniz"
      title="Masanıza giriş yapın"
      description="Rezervasyonlarınızı yönetin ve bir sonraki akşam için bilgilerinizi hazır tutun."
      footer={
        <>
          MEKAN 76’da yeni misiniz?{' '}
          <Link href="/signup" className="text-gold underline-offset-4 hover:underline">
            Hesap oluşturun
          </Link>
        </>
      }
    >
      <LoginForm next={next} />
    </AuthShell>
  );
}
