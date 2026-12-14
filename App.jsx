import { useMemo, useState } from 'react'
import Booking from './booking.jsx'
import Statistics from './statistics.jsx'
import Account from './account.jsx'
import { CarFront, LayoutDashboard, CalendarCheck, ClipboardList, BarChart3, Menu, X, Droplets, Wrench, CheckCircle2, Clock3, Users, Euro } from 'lucide-react'

const initialBookings = [
  { id: 1, client: 'Yassine Amrani', service: 'Lavage complet', vehicle: 'Dacia Logan', date: '2026-12-16', time: '10:00', status: 'En attente', price: 150 },
  { id: 2, client: 'Sara Benali', service: 'Vidange', vehicle: 'Peugeot 208', date: '2026-12-16', time: '14:30', status: 'Acceptée', price: 350 },
  { id: 3, client: 'Omar El Fassi', service: 'Nettoyage intérieur', vehicle: 'Renault Clio', date: '2026-12-17', time: '09:00', status: 'Terminée', price: 120 }
]

const services = [
  { icon: Droplets, name: 'Lavage complet', desc: 'Nettoyage extérieur et intérieur de votre véhicule.', price: '150 DH' },
  { icon: CarFront, name: 'Nettoyage intérieur', desc: 'Aspiration, nettoyage des sièges et du tableau de bord.', price: '120 DH' },
  { icon: Wrench, name: 'Vidange', desc: 'Remplacement de l’huile moteur et contrôle de base.', price: 'À partir de 350 DH' }
]

export default function App() {
  const [page, setPage] = useState('Accueil')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [bookings, setBookings] = useState(initialBookings)
  const [form, setForm] = useState({ client: '', service: 'Lavage complet', vehicle: '', date: '', time: '' })
  const [notice, setNotice] = useState('')

  const totalRevenue = useMemo(() => bookings.filter(b => b.status === 'Terminée').reduce((sum, b) => sum + b.price, 0), [bookings])
  const nav = [
    ['Accueil', LayoutDashboard], ['Services', CarFront], ['Réservation', CalendarCheck],
    ['Demandes', ClipboardList], ['Statistiques', BarChart3], ['Mon compte', Users]
  ]

  function createBooking(e) {
    e.preventDefault()
    if (!form.client || !form.vehicle || !form.date || !form.time) return
    setBookings(prev => [{ ...form, id: Date.now(), status: 'En attente', price: form.service === 'Vidange' ? 350 : form.service === 'Nettoyage intérieur' ? 120 : 150 }, ...prev])
    setForm({ client: '', service: 'Lavage complet', vehicle: '', date: '', time: '' })
    setNotice('Votre demande de réservation a été enregistrée.')
    setPage('Demandes')
  }

  function updateStatus(id, status) {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b))
  }

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="brand"><span className="brand-icon"><CarFront size={25}/></span><span>Auto<span className="blue">Care</span></span></div>
      <p className="side-label">MENU PRINCIPAL</p>
      <nav>{nav.map(([label, Icon]) => <button key={label} className={`nav-link ${page === label ? 'active' : ''}`} onClick={() => { setPage(label); setMobileOpen(false); setNotice('') }}><Icon size={19}/>{label}</button>)}</nav>
      <div className="sidebar-bottom"><div className="support-dot"></div><div><b>AutoCare</b><small>Services automobiles à domicile</small></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button><div><span className="eyebrow">ESPACE ADMINISTRATION</span><h2>{page}</h2></div><div className="admin"><div className="avatar">A</div><div><b>Administrateur</b><small>Gestionnaire</small></div></div></header>
      <div className="content">
        {notice && <div className="notice"><CheckCircle2 size={18}/>{notice}<button onClick={() => setNotice('')}>×</button></div>}
        {page === 'Accueil' && <><section className="welcome"><div><span className="pill">BIENVENUE SUR AUTOCARE</span><h1>Vos services auto,<br/><span>directement chez vous.</span></h1><p>Gérez les réservations, les services et l’activité de votre plateforme en un seul endroit.</p><button className="primary" onClick={() => setPage('Réservation')}>Nouvelle réservation <CalendarCheck size={17}/></button></div><div className="hero-art"><div className="circle"></div><CarFront size={150} strokeWidth={1.2}/><span className="spark">✦</span></div></section>
          <section className="stats-grid"><Stat icon={ClipboardList} label="Réservations" value={bookings.length} tone="blue"/><Stat icon={Clock3} label="En attente" value={bookings.filter(b=>b.status==='En attente').length} tone="orange"/><Stat icon={Users} label="Clients" value={new Set(bookings.map(b=>b.client)).size} tone="purple"/><Stat icon={Euro} label="Revenu terminé" value={`${totalRevenue} DH`} tone="green"/></section>
          <section className="panel"><div className="panel-head"><div><h3>Dernières réservations</h3><p>Suivi des demandes récentes</p></div><button className="text-btn" onClick={() => setPage('Demandes')}>Voir tout →</button></div><BookingTable bookings={bookings.slice(0,4)} updateStatus={updateStatus}/></section></>}
        {page === 'Services' && <><div className="page-intro"><h1>Nos services</h1><p>Des prestations automobiles réalisées à domicile.</p></div><div className="service-grid">{services.map(({icon:Icon,name,desc,price})=><article className="service-card" key={name}><div className="service-icon"><Icon size={26}/></div><h3>{name}</h3><p>{desc}</p><div className="service-foot"><b>{price}</b><button onClick={()=>{setForm(f=>({...f,service:name}));setPage('Réservation')}}>Réserver</button></div></article>)}</div></>}
        {page === 'Réservation' && <Booking form={form} setForm={setForm} services={services} createBooking={createBooking}/>}
        {page === 'Demandes' && <><div className="page-intro"><h1>Gestion des demandes</h1><p>Acceptez, terminez ou suivez les réservations des clients.</p></div><section className="panel"><BookingTable bookings={bookings} updateStatus={updateStatus}/></section></>}
        {page === 'Statistiques' && <Statistics bookings={bookings} totalRevenue={totalRevenue}/>}
        {page === 'Mon compte' && <Account/>}
      </div>
      <footer>© 2026 AutoCare — Plateforme de services automobiles à domicile</footer>
    </main>
  </div>
}

function Stat({icon:Icon,label,value,tone}) { return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={21}/></div><div><p>{label}</p><strong>{value}</strong></div></article> }
function Field({label,children}) { return <label className="field"><span>{label}</span>{children}</label> }
function BookingTable({bookings,updateStatus}) { return <div className="table-wrap"><table><thead><tr><th>CLIENT</th><th>SERVICE</th><th>VÉHICULE</th><th>DATE</th><th>STATUT</th><th>ACTION</th></tr></thead><tbody>{bookings.length ? bookings.map(b=><tr key={b.id}><td><b>{b.client}</b></td><td>{b.service}</td><td>{b.vehicle}</td><td>{b.date}<small className="time">{b.time}</small></td><td><span className={`status ${b.status==='Terminée'?'done':b.status==='Acceptée'?'accepted':b.status==='Refusée'?'refused':'pending'}`}>{b.status}</span></td><td><select className="status-select" value={b.status} onChange={e=>updateStatus(b.id,e.target.value)}><option>En attente</option><option>Acceptée</option><option>Terminée</option><option>Refusée</option></select></td></tr>):<tr><td colSpan="6" className="empty">Aucune réservation pour le moment.</td></tr>}</tbody></table></div> }