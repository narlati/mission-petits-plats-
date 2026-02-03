import "./globals.css";
import Providers from "./providers";
import { Anton, Manrope } from 'next/font/google';

export const metadata = {
  title: "Les Petits Plats",
  description: "Découvrez nos recettes du quotidien, simples et délicieuses",
};

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${anton.variable} ${manrope.variable}`}>
      <body className="font-anton bg-(--color-background)">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
