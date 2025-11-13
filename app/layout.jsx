import './globals.css';

export const metadata = {
  title: 'Simple Techniques Generator',
  description: 'Generate simple, actionable techniques for any topic',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
