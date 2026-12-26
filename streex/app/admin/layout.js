// Layout racine de /admin : couvre tout le dashboard ET la page de connexion.
// `instant = false` opte tout le segment /admin hors de la validation
// d'affichage instantané (le dashboard lit des données à chaque requête).
export const instant = false;

export const metadata = {
  title: "Tableau de bord",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }) {
  return children;
}
