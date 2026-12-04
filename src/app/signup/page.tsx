import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import AuthShell from '@/components/AuthShell';
import SignupForm from '@/components/auth/SignupForm';
import { getSession } from '@/lib/auth';
import { ABOUT_IMAGE } from '@/lib/data';

export const metadata: Metadata = { title: 'Hesap Oluştur' };

export default async function SignupPage() {
  const session = await getSession();
  if (session) redirect(session.role === 'ADMIN' ? '/admin' : '/account');

  return (
    <AuthShell
      image={ABOUT_IMAGE}
      eyebrow="Eve katılın"
      title="Hesabınızı oluşturun"
      description="Bilgilerinizi bir kez kaydedin, saniyeler içinde rezervasyon yapın — masa geçmişiniz tek yerde kalsın."
      footer={
        <>
          Zaten hesabınız var mı?{' '}
          <Link href="/login" className="text-gold underline-offset-4 hover:underline">
            Giriş yapın
          </Link>
        </>
      }
    >
      <SignupForm />
    </AuthShell>
  );
}
