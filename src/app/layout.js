import "./globals.css";
import { LangProvider } from "../components/LangProvider";

export const metadata = {
  title: "AKA Dépannage — Plombier à Annemasse",
  description:
    "Plombier à Annemasse et dans un rayon de 30 km : dépannage, chauffage, recherche de fuite, installation sanitaire. Appelez le 06 01 48 52 23.",
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
