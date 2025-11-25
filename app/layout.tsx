import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Liver Cleanse & Detox ? ?nergie et digestion naturelles',
  description: "Soulagez la fatigue et soutenez votre foie avec une formule naturelle (Chardon-Marie, pissenlit, curcuma).",
  keywords: ['foie', 'detox', 'chardon-marie', 'pissenlit', 'curcuma', 'digestion', 'vitalit?'],
  openGraph: {
    title: 'Liver Cleanse & Detox',
    description: "Nettoyage profond et naturel du foie ? retrouvez votre vitalit?.",
    url: 'https://agentic-c4566461.vercel.app',
    siteName: 'Liver Cleanse & Detox',
    type: 'website'
  },
  metadataBase: new URL('https://agentic-c4566461.vercel.app'),
  alternates: {
    canonical: '/'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        {children}
      </body>
    </html>
  );
}
