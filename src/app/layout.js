import '@/styles/globals.css';

export const metadata = {
  title: 'Stichy — Smart Indian Calorie Tracker',
  description: 'AI-powered multimodal dietary tracking designed for Indian cuisine. Snap a photo, speak your ingredients, get instant nutritional breakdown.',
  keywords: 'calorie tracker, indian food, nutrition, AI, diet, health, macros',
  authors: [{ name: 'Stichy' }],
  viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
  icons: {
    icon: '/mascots/waving.svg',
  },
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
        {children}
      </body>
    </html>
  );
}
