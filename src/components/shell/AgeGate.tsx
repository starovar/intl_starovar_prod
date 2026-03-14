'use client';

import { useRouter } from 'next/navigation';
import Head from 'next/head';
import Image from 'next/image';

export default function AgeGate() {
  const router = useRouter();

  const getLocaleFromPath = () => {
    if (typeof window === 'undefined') return 'uk';
    const segments = window.location.pathname.split('/');
    return segments[1] === 'en' ? 'en' : 'uk';
  };

  const locale = getLocaleFromPath();

  const content = {
    uk: {
      title: 'Вам є 18 років?',
      law: 'Згідно з Законом України № 3817-IX «Про державне регулювання виробництва і обігу спирту та алкогольних напоїв», доступ до цього сайту дозволено лише особам, які досягли 18 років.',
      confirm: 'Будь ласка, підтвердіть свій вік, щоб продовжити перегляд.',
      yes: 'Так',
      no: 'Ні',
      slogan: 'Смак традицій. Вибір дорослих.',
    },
    en: {
      title: 'Are you 18 or older?',
      law: 'According to Ukrainian Law № 3817-IX "On State Regulation of Alcohol Production and Distribution", access to this site is permitted only to users aged 18 and above.',
      confirm: 'Please confirm your age to continue browsing.',
      yes: 'Yes',
      no: 'No',
      slogan: 'Taste of tradition. Choice of adults.',
    },
  };

  const handleAccept = () => {
    localStorage.setItem('ageConfirmed', 'true');
    const pathname = window.location.pathname;

    if (pathname.includes('/underage')) {
      router.replace(`/${locale}`);
    } else {
      window.location.reload();
    }
  };

  const handleDecline = () => {
    localStorage.setItem('ageConfirmed', 'false');
    window.location.replace(`/${locale}/underage`);
  };

  return (
    <>
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="fixed inset-0 bg-black bg-opacity-80 z-[9999] flex items-center justify-center">
        <div className="bg-gray-50/5 border border-white/10 text-[#f5f5f5] p-6 rounded-lg shadow-xl max-w-sm text-center">
          <div className="mb-4 flex justify-center">
            <Image
              src="/logo.svg"
              alt="Старовар"
              width={80}
              height={80}
              priority
            />
          </div>
          <p className="text-sm italic mb-4">{content[locale].slogan}</p>
          <h2 className="text-lg font-semibold mb-4">{content[locale].title}</h2>
          <p className="text-xs text-[#ccc] mb-6">{content[locale].law}</p>
          <p className="text-xs mb-6">{content[locale].confirm}</p>
          <div className="flex justify-center gap-4">
            <button
              onClick={handleAccept}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded text-white transition"
              aria-label="Confirm age"
            >
              {content[locale].yes}
            </button>
            <button
              onClick={handleDecline}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded text-white transition"
              aria-label="Decline age"
            >
              {content[locale].no}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
