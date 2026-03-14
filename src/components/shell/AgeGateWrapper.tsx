'use client';

import { useEffect, useState } from 'react';
import AgeGate from './AgeGate';

export default function AgeGateWrapper({ children }: { children: React.ReactNode }) {
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    const accepted = localStorage.getItem('ageConfirmed');
    setAllowed(accepted === 'true');
  }, []);

  if (allowed === null) {
    return <div className="min-h-screen bg-black" />;
  }

  if (!allowed) {
    return <AgeGate />;
  }

  return <>{children}</>;
}
