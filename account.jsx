import './account.css'
import { UserRound, Mail, ShieldCheck } from 'lucide-react'

export default function Account() {
  return <>
    <div className="page-intro"><h1>Mon compte</h1><p>Informations de votre espace administrateur.</p></div>
    <section className="panel account-card">
      <div className="account-avatar"><UserRound size={34}/></div>
      <div><h2>Administrateur AutoCare</h2><p>Gestionnaire de la plateforme</p></div>
      <div className="account-detail"><Mail size={18}/><span>Compte administrateur</span></div>
      <div className="account-detail"><ShieldCheck size={18}/><span>Accès : Administration</span></div>
    </section>
  </>
}
