'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const messages = {
  uk: {
    title: 'Доступ заборонено',
    description: 'Цей сайт призначений лише для повнолітніх користувачів.',
    button: 'Повернутись на сайт',
    legalNotice: (
      <>
        <p className="mb-2">🚫 <strong>Доступ обмежено</strong></p>
        <p className="mb-2">
          На жаль, ми не можемо надати доступ до цього сайту. Згідно з Законом України № 3817-IX, інформація про алкогольні напої доступна лише особам, які досягли 18 років.
        </p>
        <p className="mb-2">
          Ми дбаємо про вашу безпеку та дотримання законодавства.
        </p>
        <p className="mb-2">
          🔗 Докладніше про закон:{' '}
          <a
            href="https://tax.gov.ua/zakonodavstvo/podatkove-zakonodavstvo/zakoni-ukraini/79304.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-400 hover:text-blue-300"
          >
            tax.gov.ua
          </a>
        </p>
        <p>
          Якщо ви помилково вказали вік —{' '}
          <button
            onClick={() => window.location.replace('/uk')}
            className="underline text-blue-400 hover:cursor-pointer hover:text-blue-300"
          >
            повернутися та підтвердити заново
          </button>.
        </p>
      </>
    ),
    contact: {
      company: 'Старовар',
      email: 'info@starovar.ua',
      phone1: '+38 (067) 123-45-67',
      phone2: '+38 (050) 765-43-21',
    },
  },
  en: {
    title: 'Access Denied',
    description: 'This site is intended for adult users only.',
    button: 'Return to site',
    legalNotice: (
      <>
        <p className="mb-2">🚫 <strong>Access Restricted</strong></p>
        <p className="mb-2">
          Unfortunately, we cannot grant access to this site. According to Ukrainian Law № 3817-IX, information about alcoholic products is available only to users aged 18 and older.
        </p>
        <p className="mb-2">
          We care about your safety and legal compliance.
        </p>
        <p className="mb-2">
          🔗 Learn more:{' '}
          <a
            href="https://tax.gov.ua/zakonodavstvo/podatkove-zakonodavstvo/zakoni-ukraini/79304.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-400"
          >
            tax.gov.ua
          </a>
        </p>
        <p>
          If you entered your age incorrectly —{' '}
          <button
            onClick={() => window.location.replace('/en')}
            className="underline text-blue-400 hover:text-blue-300"
          >
            return and confirm again
          </button>.
        </p>
      </>
    ),
    contact: {
      company: 'Starovar',
      email: 'info@starovar.ua',
      phone1: '+38 (067) 123-45-67',
      phone2: '+38 (050) 765-43-21',
    },
  },
};

export default function UnderagePage() {
  const pathname = usePathname();
  const locale = pathname?.split('/')[1] === 'en' ? 'en' : 'uk';
  const { legalNotice, title, description, button, contact } = messages[locale];
  const [returning, setReturning] = useState(false);

  const handleReturn = () => {
    localStorage.removeItem('ageConfirmed');
    setReturning(true);
    window.location.replace(`/${locale}`);
  };

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-neutral-950 text-white">
      {/* Мʼяке пояснення зверху */}
      <div className="text-xs text-neutral-400 mb-6 max-w-md">{legalNotice}</div>

      {/* Основний заголовок */}
      <h1 className="text-3xl font-bold mb-4">{title}</h1>
      <p className="text-lg mb-6">{description}</p>

      {/* Кнопка повернення */}
      <button
        onClick={handleReturn}
        disabled={returning}
        className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white hover:cursor-pointer rounded transition disabled:opacity-50"
      >
        {button}
      </button>

      {/* Контакти */}
      <footer className="mt-12 text-sm text-neutral-400">
        <p className="mb-1">{contact.company}</p>
        <p className="mb-1">
          <a href={`mailto:${contact.email}`} className="underline">{contact.email}</a>
        </p>
        <p>{contact.phone1}</p>
        <p>{contact.phone2}</p>
      </footer>
    </main>
  );
}
