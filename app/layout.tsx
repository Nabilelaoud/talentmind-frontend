import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Toast from "../components/Toast";
import { GlobalProvider } from "../context/GlobalContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <GlobalProvider>
          <Header />
          {children}
          <Footer />
          <Toast />
        </GlobalProvider>
      </body>
    </html>
  );
}
