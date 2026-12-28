import "@fontsource/cinzel/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/inter/latin-400.css";
import "./globals.css";
import { settings } from "../data/kingdom";
export const metadata = {
  title: settings.title,
  description:
    "A personal New Year’s gift with a winter quest and a midnight letter.",
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <noscript>
          Enable JavaScript to explore the kingdom and open your letter.
        </noscript>
        {children}
      </body>
    </html>
  );
}
