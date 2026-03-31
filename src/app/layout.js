import '@/styles/globals.css';
import ClientProviders from '@/components/providers/ClientProviders';

export const metadata = {
  title: 'Stitchy — Smart Indian Calorie Tracker',
  description: 'AI-powered multimodal dietary tracking designed for Indian cuisine. Snap a photo, speak your ingredients, get instant nutritional breakdown.',
  keywords: 'calorie tracker, indian food, nutrition, AI, diet, health, macros',
  authors: [{ name: 'Stitchy' }],
  icons: {
    icon: '/mascots/waving.svg',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#FBF9F6" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}

