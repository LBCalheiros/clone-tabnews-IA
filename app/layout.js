import "./globals.css";

export const metadata = {
  title: "TabNews em construção",
  description:
    "Plataforma em desenvolvimento inspirada no TabNews para conteúdos técnicos.",
};

const themeInitScript = `(() => {
  try {
    const theme = window.localStorage.getItem("theme");
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    }
  } catch {}
})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
