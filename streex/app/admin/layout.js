// Layout racine de /admin : couvre tout le dashboard ET la page de connexion.
export const metadata = {
  title: "Tableau de bord",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }) {
  return children;
}
