import './booking.css'

export default function Booking({ form, setForm, services, createBooking }) {
  return <>
    <div className="page-intro"><h1>Créer une réservation</h1><p>Remplissez les informations du client et du véhicule.</p></div>
    <form className="panel booking-form" onSubmit={createBooking}>
      <div className="form-grid">
        <Field label="Nom du client"><input required value={form.client} onChange={e=>setForm({...form,client:e.target.value})} placeholder="Ex. Ahmed Benali"/></Field>
        <Field label="Véhicule"><input required value={form.vehicle} onChange={e=>setForm({...form,vehicle:e.target.value})} placeholder="Ex. Dacia Logan"/></Field>
        <Field label="Service"><select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>{services.map(s=><option key={s.name}>{s.name}</option>)}</select></Field>
        <Field label="Date"><input required type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></Field>
        <Field label="Heure"><input required type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})}/></Field>
      </div>
      <button className="primary" type="submit">Confirmer la réservation</button>
    </form>
  </>
}
function Field({label,children}) { return <label className="field"><span>{label}</span>{children}</label> }
