import './statistics.css'
import { ClipboardList, Clock3, CheckCircle2, Euro } from 'lucide-react'

export default function Statistics({ bookings, totalRevenue }) {
  const pending = bookings.filter(b=>b.status==='En attente').length
  const completed = bookings.filter(b=>b.status==='Terminée').length
  return <>
    <div className="page-intro"><h1>Statistiques</h1><p>Aperçu de l’activité de votre plateforme AutoCare.</p></div>
    <section className="stats-grid">
      <Stat icon={ClipboardList} label="Total réservations" value={bookings.length} tone="blue"/>
      <Stat icon={Clock3} label="En attente" value={pending} tone="orange"/>
      <Stat icon={CheckCircle2} label="Terminées" value={completed} tone="green"/>
      <Stat icon={Euro} label="Chiffre d’affaires terminé" value={`${totalRevenue} DH`} tone="purple"/>
    </section>
    <section className="panel chart-panel"><div className="panel-head"><div><h3>Réservations par statut</h3><p>Répartition actuelle des demandes</p></div></div>
      {['En attente','Acceptée','Terminée','Refusée'].map((status,i)=>{const count=bookings.filter(b=>b.status===status).length;const max=Math.max(bookings.length,1);return <div className="bar-row" key={status}><span>{status}</span><div className="bar-track"><div className={`bar bar-${i}`} style={{width:`${count/max*100}%`}}/></div><b>{count}</b></div>})}
    </section>
  </>
}
function Stat({icon:Icon,label,value,tone}) { return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={21}/></div><div><p>{label}</p><strong>{value}</strong></div></article> }
