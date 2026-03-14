'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/navbar/Navbar';
import Footer from '@/components/footer/Footer';
import AgeGateWrapper from '@/components/shell/AgeGateWrapper';
import { cn } from '@/lib/utils';

export default function ClientLayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isUnderagePage = pathname.includes('/underage');

  if (isUnderagePage) {
    return <div className="min-h-screen">{children}</div>;
  }

  return (
    <AgeGateWrapper>
      <Navbar />
      <div className={cn('min-h-screen', 'pt-16', 'bg-black')}>
        {children}
      </div>
      <Footer />
    </AgeGateWrapper>
  );
}
