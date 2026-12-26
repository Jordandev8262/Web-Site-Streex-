import { ADMIN_EMAIL_DEFAULT } from "@/lib/auth";
import LoginForm from "./LoginForm";

// Page serveur : fournit l'e-mail administrateur par défaut au formulaire client.
export default function AdminLoginPage() {
  const defaultEmail = process.env.ADMIN_EMAIL || ADMIN_EMAIL_DEFAULT;
  return <LoginForm defaultEmail={defaultEmail} />;
}
