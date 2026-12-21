import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  home: <><rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/><circle cx="9" cy="7" r="4"/></>,
  book: <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6m-6 4h6m-6 4h3"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5h2m4 0h2"/></>,
  chart: <><path d="M3 3v18h18M7 15l4-4 4 2 5-6"/></>,
  monitor: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  diagonal: <path d="M6 18 18 6M8 6h10v10"/>,
  chevron: <path d="m9 18 6-6-6-6"/>,
  down: <path d="m6 9 6 6 6-6"/>,
  plus: <path d="M12 5v14M5 12h14"/>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  pulse: <path d="M2 12h5l3-7 4 14 3-7h5"/>,
  play: <path d="M8 5.5v13l11-6.5z"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
  sliders: <><path d="M4 7h16M4 12h16M4 17h16"/><path strokeWidth="4" d="M8 7h.1m7 5h.1m-5 5h.1"/></>,
  logout: <path d="M10 4H5v16h5m4-12 4 4-4 4m-5-4h11"/>,
  spark: <path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"/>,
}
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">{paths[name] || paths.spark}</svg>
}
function Logo() {
  return <div className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-[13px] bg-brand text-white"><svg width="25" height="25" viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M14 14c-6 0-8.5-3-8.5-6A3.5 3.5 0 0 1 9 4.5c3 0 5 3 5 9.5Zm0 0c0-6 3-8.5 6-8.5A3.5 3.5 0 0 1 23.5 9c0 3-3 5-9.5 5Zm0 0c6 0 8.5 3 8.5 6a3.5 3.5 0 0 1-3.5 3.5c-3 0-5-3-5-9.5Zm0 0c0 6-3 8.5-6 8.5A3.5 3.5 0 0 1 4.5 19c0-3 3-5 9.5-5Z" fill="currentColor"/></svg></span><div><div className="font-display text-[21px] leading-tight font-extrabold tracking-[-.06em]">nexo<span className="text-brand">.</span></div><div className="text-xs font-semibold text-muted">Espacio terapéutico</div></div></div>
}
const card = 'rounded-[20px] border border-line bg-white shadow-[0_2px_5px_#28134405]'
const input = 'min-h-11 w-full rounded-xl border border-[#ded7e9] bg-white px-3 py-2 text-ink'
const tones = ['bg-[#eee8ff] text-[#6338c4]', 'bg-[#def3eb] text-[#216954]', 'bg-[#fff0da] text-[#825219]', 'bg-[#fbe8f1] text-[#993a67]']
function Tile({ icon, tone = 0 }: { icon: string; tone?: number }) { return <span className={`grid size-11 shrink-0 place-items-center rounded-[13px] ${tones[tone % tones.length]}`}><Icon name={icon}/></span> }
function Button({ children, onClick, icon, variant = 'primary', type = 'button', disabled = false }: { children: ReactNode; onClick?: () => void; icon?: string; variant?: 'primary' | 'secondary' | 'light' | 'ghost'; type?: 'button' | 'submit'; disabled?: boolean }) {
  return <button type={type} disabled={disabled} onClick={onClick} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-center font-bold transition disabled:opacity-50 ${variant === 'primary' ? 'bg-brand text-white hover:bg-[#542eb0]' : variant === 'light' ? 'bg-white text-[#5930b0] hover:bg-[#f1eaff]' : variant === 'ghost' ? 'text-brand hover:bg-[#f1eaff]' : 'border border-line bg-white text-ink hover:bg-wash'}`}>{icon && <Icon name={icon} size={17}/>} {children}</button>
}
function Field({ label, children }: { label: string; children: ReactNode }) { return <label className="grid gap-2 font-semibold">{label}{children}</label> }
function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const el = ref.current; el?.showModal(); return () => el?.close() }, [])
  return <dialog ref={ref} onCancel={e => { e.preventDefault(); close() }} aria-label={title} className="fixed inset-0 m-auto max-h-[88dvh] w-[min(92vw,620px)] overflow-auto rounded-[24px] border border-line bg-white p-6 text-ink backdrop:bg-[#211639]/45 sm:p-8"><div className="mb-5 flex items-center justify-between gap-4"><h2 className="font-display text-2xl font-extrabold">{title}</h2><button type="button" onClick={close} aria-label="Cerrar" className="grid size-11 shrink-0 place-items-center rounded-xl bg-wash"><Icon name="close"/></button></div>{children}</dialog>
}
function HeroArt() {
  return <svg className="pointer-events-none absolute right-0 bottom-0 h-full w-[51%] min-w-[420px] max-md:opacity-30" viewBox="0 0 500 230" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <defs><linearGradient id="petal" x2="1" y2="1"><stop stopColor="#f1dfff"/><stop offset="1" stopColor="#bb93fa"/></linearGradient><pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#dac5ff" opacity=".42"/></pattern></defs>
    <path d="M255 230C92 166 187 13 335 17c104 2 149 63 165 103v110Z" fill="#8b5de1" opacity=".48"/>
    <circle cx="435" cy="79" r="98" fill="none" stroke="#b692f4" opacity=".35"/><circle cx="435" cy="79" r="122" fill="none" stroke="#b692f4" opacity=".34"/><circle cx="435" cy="79" r="149" fill="none" stroke="#b692f4" opacity=".3"/>
    <path d="M150 215C206 194 357 205 462 124M168 230c72-14 263-21 332-125" fill="none" stroke="#bc9aed" opacity=".45"/><rect x="394" y="149" width="105" height="80" fill="url(#dots)"/>
    <g transform="translate(321 118) rotate(-13)"><path d="M0 0C-76 4-102-45-75-64-53-79-14-53 0 0Z" fill="#ceb3ff"/><path d="M0 0c-41-57-8-105 23-88C52-71 34-23 0 0Z" fill="url(#petal)"/><path d="M0 0c57-47 108-24 99 7C91 35 46 36 0 0Z" fill="#ac87ef"/><path d="M0 0c50 48 29 92-1 82C-28 73-31 33 0 0Z" fill="#ead8ff"/><path d="M0 0c-24 68-75 72-86 46C-96 20-56-3 0 0Z" fill="#b892f5"/><circle r="15" fill="#ffe0a5"/><circle r="5" fill="#975dc6"/></g>
    <path d="M157 72c0 15-8 23-23 23 15 0 23 8 23 23 0-15 8-23 23-23-15 0-23-8-23-23Z" fill="#ffe1a6"/><path d="M429 39c0 9-5 14-14 14 9 0 14 5 14 14 0-9 5-14 14-14-9 0-14-5-14-14ZM217 154c0 7-4 11-11 11 7 0 11 4 11 11 0-7 4-11 11-11-7 0-11-4-11-11Z" fill="#e8d4ff"/><circle cx="192" cy="124" r="4" fill="#d1b2ff"/><circle cx="452" cy="125" r="4" fill="#ffe1a6"/>
  </svg>
}

type Patient = { id: number; name: string; age: number; history: string; medical?: { text: string; source: string; notes: string } }
type Mode = 'Individual' | 'Grupal'
type Program = { id: number; name: string; area: string; kind: Mode; activities: string[]; patientIds: number[] }
type Session = { id: number; ids: number[]; programIds: number[]; kind: Mode; date: string; time: string; reminder: boolean }
type SessionResponse = { prompt: string; answer: string; correct: boolean }
type Result = { id: string; session: number; patient: number; program: number; date: string; activity: string; score: number; duration: number; elapsedSeconds?: number; responses?: SessionResponse[]; notes: string; settings: string }
const areas = ['Lenguaje', 'Comunicación', 'Emociones', 'Conducta', 'Funciones ejecutivas']
const activities = ['Explorar colores', 'Asociar formas', 'Encontrar parejas']
const day = (offset = 0) => { const d = new Date(); d.setDate(d.getDate() + offset); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}` }
const dateText = (value: string, options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }) => new Date(`${value}T12:00:00`).toLocaleDateString('es-ES', options)
const normalizeName = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu,'').trim().replace(/\s+/g,' ').toLocaleLowerCase('es')
const seedPatients: Patient[] = [
  { id: 1, name: 'Mateo García', age: 7, history: 'En las sesiones de ejemplo se utilizan apoyos visuales para presentar las consignas.' },
  { id: 2, name: 'Lucía Fernández', age: 8, history: '' }, { id: 3, name: 'Sofía Martínez', age: 6, history: '' },
  { id: 4, name: 'Hugo Rivera', age: 9, history: '' }, { id: 5, name: 'Valentina Cruz', age: 7, history: '' }, { id: 6, name: 'Leo Torres', age: 8, history: '' },
]
const seedPrograms: Program[] = [
  { id: 1, name: 'Lenguaje y comunicación', area: 'Lenguaje', kind: 'Individual', activities: [activities[0], activities[1]], patientIds: [1,5] },
  { id: 2, name: 'Reconociendo emociones', area: 'Emociones', kind: 'Individual', activities: [activities[0]], patientIds: [1,2] },
  { id: 3, name: 'Atención y memoria', area: 'Funciones ejecutivas', kind: 'Grupal', activities: [activities[2], activities[1]], patientIds: [3,4] },
  { id: 4, name: 'Comunicación en equipo', area: 'Comunicación', kind: 'Grupal', activities: [activities[1]], patientIds: [1,2,6] },
]
const seedSessions: Session[] = [
  { id: 1, ids: [1], programIds: [1], kind: 'Individual', date: day(), time: '09:00', reminder: true },
  { id: 2, ids: [2], programIds: [2], kind: 'Individual', date: day(), time: '10:30', reminder: false },
  { id: 3, ids: [3, 4], programIds: [3], kind: 'Grupal', date: day(), time: '12:00', reminder: false },
  { id: 4, ids: [5], programIds: [1], kind: 'Individual', date: day(1), time: '11:00', reminder: true },
]
const seedResults: Result[] = [44, 58, 53, 72, 67, 84].map((score, i) => ({
  id: `demo-${i}`,
  session: -i-1,
  patient: 1,
  program: 1,
  date: day(-2-(5-i)*5),
  activity: activities[i%2],
  score,
  duration: 20+i,
  elapsedSeconds: (20+i)*60,
  responses: [
    { prompt: 'Seleccionar la figura solicitada', answer: 'Círculo', correct: i%2===0 },
    { prompt: 'Seleccionar la figura solicitada', answer: i%3===0?'Cuadrado':'Triángulo', correct: i%3!==0 },
    { prompt: 'Seleccionar la figura solicitada', answer: 'Estrella', correct: i%2===1 },
  ],
  notes: 'Registro ficticio de ejemplo.',
  settings: 'Nivel inicial · Apoyo visual',
}))
type View = 'Inicio' | 'Pacientes' | 'Programas' | 'Agenda' | 'Seguimiento'
const nav: { label: View; icon: string }[] = [{label:'Inicio',icon:'home'},{label:'Pacientes',icon:'users'},{label:'Programas',icon:'book'},{label:'Agenda',icon:'calendar'},{label:'Seguimiento',icon:'chart'}]
const initials = (name: string) => name.split(' ').slice(0,2).map(n=>n[0]).join('')
function Avatar({ name, tone = 0 }: { name: string; tone?: number }) { return <span className={`grid size-10 shrink-0 place-items-center rounded-full text-xs font-bold ${tones[tone%4]}`} aria-hidden="true">{initials(name)}</span> }
function Heading({ title, text, action }: { title: string; text: string; action?: ReactNode }) { return <div className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="font-display text-[30px] leading-tight font-extrabold tracking-[-.045em] sm:text-[34px]">{title}</h1><p className="mt-2 text-muted">{text}</p></div>{action}</div> }
function Badge({ children, tone = 0 }: { children: ReactNode; tone?: number }) { return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${tones[tone%4]}`}>{children}</span> }
function Empty({ children }: { children: ReactNode }) { return <p className="rounded-xl bg-wash px-4 py-6 text-center text-muted">{children}</p> }
function Chart({ results }: { results: Result[] }) {
  const [period, setPeriod] = useState('30')
  const entries = results.filter(r=>r.date>=day(-Number(period))).sort((a,b)=>a.date.localeCompare(b.date)).slice(-8)
  const points = entries.map((r,i)=>[entries.length===1 ? 290 : 47+i*512/(entries.length-1), 164-r.score*1.45])
  const line = points.map(([x,y],i)=>`${i?'L':'M'} ${x} ${y}`).join(' ')
  return <section className={`${card} p-5 sm:p-6`}>
    <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-display text-[18px] font-extrabold tracking-tight">Evolución de resultados generales</h2><p className="mt-1 text-muted">Puntuaciones registradas en las ultimas sesiones</p></div><select aria-label="Periodo del gráfico" value={period} onChange={e=>setPeriod(e.target.value)} className={`${input} w-auto text-sm font-semibold`}><option value="30">Últimos 30 días</option><option value="90">Últimos 90 días</option><option value="7">Últimos 7 días</option></select></div>
    {points.length ? <><svg viewBox="0 0 590 185" className="mt-4 w-full overflow-visible" role="img" aria-label={entries.map(r=>`${dateText(r.date)}: ${r.score}%`).join('; ')}>
      <defs><linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#cbb6fb" stopOpacity=".62"/><stop offset="1" stopColor="#eee6ff" stopOpacity=".2"/></linearGradient></defs>
      {[100,75,50,25,0].map(n=><g key={n}><text x="0" y={168-n*1.45} fontSize="13" fill="#635b74">{n}%</text><path d={`M47 ${164-n*1.45} H559`} stroke="#eae5f1" strokeDasharray="4 4"/></g>)}
      {points.length > 1 && <path d={`${line} L559 164 H47 Z`} fill="url(#chart-fill)"/>}<path d={line} stroke="#7549d8" strokeWidth="3" fill="none" strokeLinejoin="round"/>
      {points.map(([x,y],i)=><circle key={entries[i].id} cx={x} cy={y} r="4.5" fill="white" stroke="#7549d8" strokeWidth="2.5"><title>{`${dateText(entries[i].date)} · ${entries[i].score}%`}</title></circle>)}
    </svg><div className="mt-[-6px] flex items-center justify-between gap-2 pl-[8%] pr-[4%] text-xs text-muted"><span>{dateText(entries[0].date)}</span>{entries.length>4 && <span>{dateText(entries[Math.floor(entries.length/2)].date)}</span>}{entries.length>1&&<span>{dateText(entries.at(-1)!.date)}</span>}</div><div className="mt-4 flex items-center gap-2 text-muted"><span className="size-2.5 rounded-full bg-[#7549d8]"/> Resultado registrado</div></> : <div className="mt-5"><Empty>No hay resultados en este periodo.</Empty></div>}
  </section>
}

export default function App() {
  const [view,setView] = useState<View>('Inicio')
  const [patients,setPatients] = useState(seedPatients)
  const [programs,setPrograms] = useState(seedPrograms)
  const [sessions,setSessions] = useState(seedSessions)
  const [results,setResults] = useState(seedResults)
  const [patientId,setPatientId] = useState<number|null>(null)
  const [tab,setTab] = useState('Perfil')
  const [query,setQuery] = useState('')
  const [filter,setFilter] = useState(0)
  const [programFilter,setProgramFilter] = useState(0)
  const [trackingSession,setTrackingSession] = useState<number|null>(null)
  const [agendaDate,setAgendaDate] = useState('')
  const [modal,setModal] = useState<'patient'|'program'|'participants'|'session'|'reminders'|'result'|'account'|null>(null)
  const [editProgram,setEditProgram] = useState<Program|null>(null)
  const [editPatient,setEditPatient] = useState<Patient|null>(null)
  const [detail,setDetail] = useState<Result|null>(null)
  const [message,setMessage] = useState('')
  const [signedIn,setSignedIn] = useState(true)
  const [kiosk,setKiosk] = useState(false)
  const [active,setActive] = useState<Session|null>(null)
  const currentPatient = patients.find(p=>p.id===patientId)
  const patientPrograms = programs.filter(p=>currentPatient && p.patientIds.includes(currentPatient.id))
  const name = (id: number) => patients.find(p=>p.id===id)?.name ?? 'Paciente'
  const programName = (id: number) => programs.find(p=>p.id===id)?.name ?? 'Programa'
  const sessionPrograms = (s:Session) => s.programIds.map(programName).join(' · ')
  const complete = (id:number) => results.some(r=>r.session===id)
  const upcoming = sessions.filter(s=>s.date>=day()&&!complete(s.id)).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))
  const today = sessions.filter(s=>s.date===day())
  const reminders = upcoming.filter(s=>s.reminder)
  const agendaSessions = sessions.filter(s=>!agendaDate||s.date===agendaDate).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))
  const agendaDays = [...new Set(agendaSessions.map(s=>s.date))]
  function go(next: View) { setView(next); setPatientId(null); setQuery(''); setFilter(0); setProgramFilter(0); setKiosk(false); window.scrollTo(0,0) }
  function notify(text:string) { setMessage(text) }
  useEffect(()=>{ if(!message) return; const timer=window.setTimeout(()=>setMessage(''),4200); return ()=>window.clearTimeout(timer) },[message])
  function openPatient(id:number) { setPatientId(id); setTab('Perfil'); window.scrollTo(0,0) }
  function launch(s?:Session) { if(s&&s.date!==day())return; setActive(s??null); setKiosk(true); window.scrollTo(0,0) }
  function saveResults(items:Result[]) { setResults(old=>[...old,...items]); setActive(null); go('Seguimiento'); notify('Resultados guardados en esta demostración.') }
  function sessionRow(s:Session, compact=false) {
    return <div key={s.id} className="flex min-w-0 flex-wrap items-center gap-3 border-b border-line py-3 last:border-0"><Avatar name={name(s.ids[0])} tone={s.programIds[0]-1}/><div className="min-w-[110px] flex-1"><div className="break-words font-bold">{s.kind==='Grupal' ? 'Sesión grupal' : name(s.ids[0])}</div><div className="mt-0.5 break-words text-muted">{sessionPrograms(s)}{compact && s.date!==day() ? ` · ${dateText(s.date)}` : ''}{!compact&&s.kind==='Grupal' ? ` · ${s.ids.map(name).join(', ')}` : ''}</div></div><div className="ml-auto flex shrink-0 items-center gap-2"><span className="font-bold text-muted">{s.time}</span>{complete(s.id) ? <Badge tone={1}>Finalizada</Badge> : s.date===day() ? <button type="button" aria-label={`Iniciar sesión de ${s.ids.map(name).join(', ')}`} onClick={()=>launch(s)} className="grid size-11 place-items-center rounded-xl text-brand hover:bg-[#eee8ff]"><Icon name={compact?'chevron':'play'} size={17}/></button> : <Badge tone={2}>{s.date>day()?'Programada':'Sin finalizar'}</Badge>}</div></div>
  }
  function records(list:Result[]) {
    return list.length ? <div className="grid gap-2">{[...list].sort((a,b)=>b.date.localeCompare(a.date)).map(r=><button key={r.id} onClick={()=>{setDetail(r);setModal('result')}} className="flex min-h-16 flex-wrap items-center gap-3 rounded-xl border border-line px-3 py-2 text-left hover:bg-wash"><Avatar name={name(r.patient)}/><span className="min-w-[120px] flex-1"><strong className="block">{name(r.patient)}</strong><span className="text-muted">{r.activity} · {programName(r.program)}</span></span><span className="text-muted">{dateText(r.date)}</span><Badge tone={1}>{r.score}%</Badge><Icon name="chevron" size={16}/></button>)}</div> : <Empty>No se encontraron registros.</Empty>
  }
  if (!signedIn) return <main className="grid min-h-dvh place-items-center p-5"><div className={`${card} w-full max-w-md p-8`}><Logo/><h1 className="mt-8 font-display text-3xl font-extrabold">Inicio de sesión</h1><p className="mt-3 text-muted">Estás en una demostración. No necesitas una cuenta ni debes ingresar datos reales.</p><div className="mt-6"><Button icon="arrow" onClick={()=>{setSignedIn(true);go('Inicio')}}>Entrar como profesional</Button></div></div></main>
  if (kiosk) return <Kiosk session={active} sessions={upcoming.filter(s=>s.date===day())} programs={programs} name={name} choose={setActive} exit={()=>{setKiosk(false);setActive(null)}} save={saveResults} schedule={()=>{setAgendaDate('');go('Agenda');setModal('session')}}/>
  return <div className="min-h-dvh lg:grid lg:grid-cols-[234px_minmax(0,1fr)]">
    <aside className="z-10 flex flex-col border-b border-line bg-white px-4 py-4 lg:sticky lg:top-0 lg:h-dvh lg:border-r lg:border-b-0 lg:px-4 lg:py-7">
      <div className="px-2"><Logo/></div>
      <p className="mt-10 mb-3 hidden px-3 text-xs font-bold tracking-[.14em] text-muted lg:block">ESPACIO DE TRABAJO</p>
      <nav aria-label="Navegación principal" className="mt-4 flex flex-wrap gap-1 lg:mt-0 lg:flex-col">{nav.map(n=><button key={n.label} onClick={()=>go(n.label)} aria-current={view===n.label?'page':undefined} className={`flex min-h-11 items-center gap-2 rounded-xl px-3 text-left font-bold lg:gap-3 ${view===n.label?'bg-[#eee8fb] text-[#6036bd]':'text-muted hover:bg-wash hover:text-ink'}`}><Icon name={n.icon} size={19}/>{n.label}</button>)}</nav>
      <div className="mt-3 border-line pt-1 lg:mt-6 lg:border-t lg:pt-5"><p className="mb-3 hidden px-3 text-xs font-bold tracking-[.14em] text-muted lg:block">ENTORNO TÁCTIL</p><button onClick={()=>launch()} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left font-bold text-muted hover:bg-wash"><Icon name="monitor" size={19}/> Modo kiosco <span className="ml-auto"><Icon name="diagonal" size={15}/></span></button></div>
      <div className="mt-auto hidden lg:block"><div className="mb-4 flex items-center gap-2 rounded-xl bg-wash px-3 py-2.5 text-sm font-semibold text-muted"><span className="size-2 rounded-full bg-[#338163]"/> Modo demostración</div><button onClick={()=>setModal('account')} className="flex min-h-14 w-full items-center gap-2 rounded-xl border-t border-line px-1 pt-3 text-left hover:bg-wash"><Avatar name="Ana Morales"/><span className="min-w-0 flex-1"><strong className="block">Ana Morales</strong><span className="text-xs font-semibold text-muted">Profesional</span></span><Icon name="down" size={15}/></button></div>
    </aside>
    <div className="min-w-0">
      <header className="flex min-h-[68px] flex-wrap items-center justify-between gap-2 border-b border-line bg-white px-4 sm:px-8"><div className="flex items-center gap-2 font-semibold text-muted"><span>Espacio profesional</span><Icon name="chevron" size={13}/><span className="font-bold text-ink">{view}</span></div><div className="flex items-center gap-3"><span className="hidden text-sm font-semibold text-muted sm:block">{dateText(day(),{day:'numeric',month:'long',year:'numeric'})}</span><button onClick={()=>setModal('reminders')} aria-label={`Recordatorios: ${reminders.length}`} className="relative grid size-11 place-items-center rounded-xl border border-line text-muted hover:bg-wash"><Icon name="bell" size={19}/>{reminders.length>0&&<span className="absolute top-2.5 right-2.5 size-2 rounded-full border border-white bg-brand"/>}</button><button onClick={()=>setModal('account')} aria-label="Cuenta de demostración" className="grid size-11 place-items-center lg:hidden"><Avatar name="Ana Morales"/></button></div></header>
      <main key={`${view}-${patientId??''}`} className="mx-auto grid max-w-[1500px] animate-arrive gap-5 px-4 py-6 sm:px-8 sm:py-7">
        {view==='Inicio' && <>
          <Heading title="Hola, Ana" text="Este es el resumen de tu espacio terapéutico." action={<Button icon="plus" onClick={()=>setModal('session')}>Programar sesión</Button>}/>
          <section className="relative isolate overflow-hidden rounded-[23px] bg-[linear-gradient(105deg,#5631ae_0%,#673ac1_59%,#794ad3_100%)] px-5 py-6 text-white sm:px-8 sm:py-7">
            <HeroArt/><div className="relative max-w-[490px]"><div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#c6a9f4] bg-[#7048c1] px-3 py-1 text-xs font-bold tracking-[.12em]"><Icon name="spark" size={13}/> ACOMPAÑAMIENTO TERAPÉUTICO</div><h2 className="max-w-[430px] font-display text-[27px] leading-[1.15] font-extrabold tracking-[-.045em] sm:text-[35px]">Cada sesión, un paso adelante.</h2><p className="mt-2.5 max-w-[350px] text-[#f6eeff]">Planifica actividades, acompaña a tus pacientes y registra su evolución en un solo lugar.</p><div className="mt-4"><Button icon="play" variant="light" onClick={()=>launch()}>Ir al modo kiosco <Icon name="arrow" size={16}/></Button></div></div>
          </section>
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-4">{[
            { icon:'users', value:patients.length, label:'Pacientes registrados', caption:'Ver pacientes', target:'Pacientes' },
            { icon:'book', value:programs.length, label:'Programas terapéuticos', caption:'Ver programas', target:'Programas' },
            { icon:'calendar', value:today.length, label:'Sesiones de hoy', caption:'Ver agenda', target:'Agenda' },
            { icon:'pulse', value:new Set(results.map(r=>r.session)).size, label:'Sesiones registradas', caption:'Ver seguimiento', target:'Seguimiento' },
          ].map((m,i)=><button key={m.label} onClick={()=>go(m.target as View)} className={`${card} group grid gap-2 p-3 text-left hover:border-[#c7b1ed] sm:p-4`}><div className="flex items-center justify-between gap-2"><Tile icon={m.icon} tone={i}/><span className="text-muted group-hover:text-brand"><Icon name="diagonal" size={17}/></span></div><div><div className="font-display text-[26px] leading-tight font-extrabold">{m.value}</div><div className="mt-1 text-sm font-semibold text-muted">{m.label}</div></div><span className="sr-only">{m.caption}</span></button>)}</div>
          <section className={`${card} min-w-0 p-5 sm:p-6`}><div className="flex flex-wrap items-center justify-between gap-2"><div><h2 className="font-display text-[18px] font-extrabold tracking-tight">Próximas sesiones</h2><p className="mt-1 text-muted">Tu agenda más próxima</p></div><Button variant="ghost" onClick={()=>{setAgendaDate('');go('Agenda')}}>Ver agenda completa <Icon name="arrow" size={17}/></Button></div><div className="mt-2">{upcoming.length ? upcoming.slice(0,3).map(s=>sessionRow(s,true)) : <Empty>No hay sesiones pendientes.</Empty>}</div></section>
        </>}
        {view==='Pacientes' && !currentPatient && <><Heading title="Pacientes" text="Gestiona los perfiles y consulta su historial." action={<Button icon="plus" onClick={()=>{setEditPatient(null);setModal('patient')}}>Registrar paciente</Button>}/><section className={`${card} p-5 sm:p-6`}><label className="relative block max-w-sm"><span className="sr-only">Buscar paciente</span><span className="pointer-events-none absolute top-3 left-3 text-muted"><Icon name="search" size={18}/></span><input className={`${input} pl-10`} placeholder="Buscar por nombre" value={query} onChange={e=>setQuery(e.target.value)}/></label><div className="mt-5">{patients.filter(p=>p.name.toLowerCase().includes(query.trim().toLowerCase())).map((p,i)=><button key={p.id} onClick={()=>openPatient(p.id)} className="flex min-h-16 w-full items-center gap-3 border-b border-line px-2 text-left last:border-0 hover:bg-wash"><Avatar name={p.name} tone={i}/><span className="flex-1 font-bold">{p.name}</span><span className="text-muted">{p.age} años</span><Icon name="chevron" size={17}/></button>)}{!patients.some(p=>p.name.toLowerCase().includes(query.trim().toLowerCase()))&&<Empty>No se encontraron pacientes.</Empty>}</div></section></>}
        {view==='Pacientes' && currentPatient && <><div><Button variant="ghost" onClick={()=>setPatientId(null)}>← Volver a pacientes</Button></div><Heading title={currentPatient.name} text={`${currentPatient.age} años · Perfil de paciente`} action={<Button variant="secondary" onClick={()=>{setEditPatient(currentPatient);setModal('patient')}}>Editar perfil</Button>}/><div role="group" aria-label="Secciones del perfil" className="flex flex-wrap gap-2">{['Perfil','Antecedentes','Programas','Historial','Evolución'].map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)} className={`min-h-11 rounded-xl px-4 font-bold ${tab===t?'bg-brand text-white':'bg-white text-muted'}`}>{t}</button>)}</div>
          {tab==='Evolución'?<Chart results={results.filter(r=>r.patient===currentPatient.id)}/>:<section className={`${card} p-5 sm:p-6`}><h2 className="mb-4 font-display text-xl font-extrabold">{({Perfil:'Información general',Antecedentes:'Antecedentes',Programas:'Programas asociados',Historial:'Historial de sesiones'} as Record<string,string>)[tab]}</h2>
            {tab==='Historial'?records(results.filter(r=>r.patient===currentPatient.id)):tab==='Antecedentes'?<div className="grid gap-5"><p className="whitespace-pre-wrap break-words text-muted">{currentPatient.history||'No se han registrado antecedentes.'}</p><div className="grid gap-2 border-t border-line pt-4"><h3 className="font-display text-lg font-extrabold">Historial médico</h3>{currentPatient.medical?.source&&<p className="break-words text-muted">Documento simulado: {currentPatient.medical.source}</p>}<p className="whitespace-pre-wrap break-words text-muted">{currentPatient.medical?.text||'No se ha registrado un historial médico.'}</p>{currentPatient.medical?.notes&&<><h4 className="font-bold">Detalles adicionales</h4><p className="whitespace-pre-wrap break-words text-muted">{currentPatient.medical.notes}</p></>}</div></div>:tab==='Programas'?(patientPrograms.length?<ul className="grid gap-2">{patientPrograms.map(p=><li key={p.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-line p-3"><Tile icon="book"/><span className="min-w-0 flex-1 break-words"><strong className="block">{p.name}</strong><span className="text-muted">{p.area}</span></span><Badge tone={p.kind==='Grupal'?1:0}>{p.kind}</Badge></li>)}</ul>:<Empty>Este paciente no tiene programas asociados.</Empty>):<><p className="text-muted">Nombre: <strong className="text-ink">{currentPatient.name}</strong></p><p className="mt-2 text-muted">Edad: <strong className="text-ink">{currentPatient.age} años</strong></p></>}
          </section>}</>}
        {view==='Programas' && <><Heading title="Programas terapéuticos" text="Organiza actividades para intervenciones individuales y grupales." action={<Button icon="plus" onClick={()=>{setEditProgram(null);setModal('program')}}>Crear programa</Button>}/><div className="grid gap-4 md:grid-cols-2">{programs.map((p,i)=><article key={p.id} className={`${card} flex flex-col gap-4 p-5`}><div className="flex flex-wrap items-center justify-between gap-2"><Tile icon="book" tone={i}/><Badge tone={p.kind==='Grupal'?1:0}>{p.kind}</Badge></div><div><h2 className="break-words font-display text-xl font-extrabold">{p.name}</h2><p className="mt-1 text-muted">{p.area}</p></div><div className="flex flex-wrap gap-2">{p.activities.map(a=><Badge key={a} tone={2}>{a}</Badge>)}</div><div className="mt-auto flex flex-wrap gap-2"><Button variant="secondary" onClick={()=>{setEditProgram(p);setModal('program')}}>Editar programa</Button><Button variant="ghost" icon="users" onClick={()=>{setEditProgram(p);setModal('participants')}}>Participantes ({p.patientIds.length})</Button></div></article>)}</div></>}
        {view==='Agenda' && <><Heading title="Agenda" text="Planifica y consulta tus sesiones individuales y grupales." action={<Button icon="plus" onClick={()=>setModal('session')}>Programar sesión</Button>}/><div className={`${card} flex flex-wrap items-end gap-3 p-4`}><Field label="Filtrar por fecha"><input className={input} type="date" value={agendaDate} onChange={e=>setAgendaDate(e.target.value)}/></Field><Button variant="secondary" onClick={()=>setAgendaDate(day())}>Hoy</Button><Button variant="secondary" onClick={()=>setAgendaDate('')}>Todas las fechas</Button><Button variant="ghost" icon="bell" onClick={()=>setModal('reminders')}>Recordatorios</Button></div>
          {agendaDays.length?agendaDays.map(date=><section key={date} className={`${card} overflow-hidden`}><div className="flex flex-wrap items-center gap-3 border-b border-line bg-[#faf8fe] px-4 py-3 sm:px-6"><Tile icon="calendar"/><h2 className="font-display text-lg font-extrabold first-letter:uppercase">{dateText(date,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</h2>{date===day()&&<Badge>Hoy</Badge>}</div><div className="px-4 sm:px-6">{agendaSessions.filter(s=>s.date===date).map(s=>sessionRow(s))}</div></section>):<Empty>No hay sesiones para mostrar.</Empty>}</>}
        {view==='Seguimiento' && <>
          <Heading title="Seguimiento" text="Selecciona un paciente para consultar sus sesiones pasadas." action={<Button variant="secondary" icon="calendar" onClick={()=>go('Agenda')}>Ir a la agenda</Button>}/>
          <section className={`${card} p-5`}>
            <Field label="Paciente">
              <select className={input} value={filter} onChange={e=>{setFilter(Number(e.target.value));setTrackingSession(null)}}><option value={0} disabled>Selecciona un paciente</option>{patients.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select>
            </Field>
          </section>
          {!filter&&<Empty>Selecciona un paciente para ver sus sesiones registradas.</Empty>}
          {!!filter&&(()=> {
            const patientSessions = [...new Set(results.filter(r=>r.patient===filter).map(r=>r.session))]
              .map(sessionId=>({sessionId, records:results.filter(r=>r.patient===filter&&r.session===sessionId)}))
              .sort((a,b)=>b.records[0].date.localeCompare(a.records[0].date))
            if(!patientSessions.length)return <Empty>Este paciente no tiene sesiones registradas.</Empty>
            const selected=patientSessions.find(item=>item.sessionId===trackingSession)
            return <div className="grid gap-4">
              <section className={`${card} p-5`}>
                <h2 className="mb-4 font-display text-xl font-extrabold">Sesiones pasadas</h2>
                <div className="grid gap-2">{patientSessions.map(({sessionId,records:sessionRecords},i)=>{
                  const first=sessionRecords[0]
                  const scheduled=sessions.find(s=>s.id===sessionId)
                  const average=Math.round(sessionRecords.reduce((total,r)=>total+r.score,0)/sessionRecords.length)
                  const elapsed=sessionRecords.reduce((total,r)=>total+(r.elapsedSeconds ?? r.duration*60),0)
                  const elapsedMinutes=Math.floor(elapsed/60)
                  const elapsedSeconds=elapsed%60
                  return <button key={sessionId} onClick={()=>setTrackingSession(sessionId)} className={`grid gap-3 rounded-xl border p-4 text-left transition ${trackingSession===sessionId?'border-brand bg-[#f7f3ff]':'border-line hover:bg-wash'}`}>
                    <span className="flex items-center gap-3"><Tile icon="calendar" tone={i%4}/><span className="min-w-0 flex-1"><strong className="block">Sesión del {dateText(first.date,{day:'numeric',month:'long',year:'numeric'})}</strong><span className="text-muted">{sessionRecords.length} {sessionRecords.length===1?'actividad':'actividades'}{scheduled?` · ${scheduled.time}`:''}</span></span><Badge tone={1}>{average}%</Badge><Icon name="chevron" size={17}/></span>
                    <span className="grid gap-2 border-t border-line pt-3 sm:grid-cols-[1fr_auto] sm:items-center">
                      <span className="grid gap-1.5"><span className="flex justify-between gap-2 text-xs font-bold text-muted"><span>Visualización general</span><span>{average}%</span></span><span className="h-2 overflow-hidden rounded-full bg-[#ebe6f3]"><span className="block h-full rounded-full bg-brand" style={{width:`${Math.min(100,average)}%`}}/></span></span>
                      <span className="text-sm font-semibold text-muted">Tiempo: {elapsedMinutes} min {elapsedSeconds} s</span>
                    </span>
                  </button>
                })}</div>
              </section>
              {selected&&<section className={`${card} p-5 sm:p-6`}>
                <h2 className="font-display text-xl font-extrabold">Detalle de la sesión</h2>
                {selected.records.map(r=>{
                  const elapsed=r.elapsedSeconds ?? r.duration*60
                  const minutes=Math.floor(elapsed/60)
                  const seconds=elapsed%60
                  return <article key={r.id} className="mt-5 border-t border-line pt-5 first:mt-3 first:border-0 first:pt-0">
                    <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-display text-lg font-extrabold">{r.activity}</h3><p className="mt-1 text-muted">{programName(r.program)} · {dateText(r.date,{day:'numeric',month:'long',year:'numeric'})}</p></div><Badge tone={1}>{r.score}%</Badge></div>
                    <dl className="mt-4 grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-wash p-3"><dt className="font-bold">Tiempo registrado</dt><dd className="text-muted">{minutes} min {seconds} s</dd></div><div className="rounded-xl bg-wash p-3"><dt className="font-bold">Configuración</dt><dd className="break-words text-muted">{r.settings}</dd></div></dl>
                    <h4 className="mt-5 font-bold">Respuestas registradas</h4>
                    {r.responses?.length?<div className="mt-2 grid gap-2">{r.responses.map((response,i)=><div key={`${r.id}-${i}`} className="flex flex-wrap items-center gap-3 rounded-xl border border-line p-3"><span className="flex-1"><strong className="block">{response.prompt}</strong><span className="text-muted">Respuesta: {response.answer}</span></span><Badge tone={response.correct?1:3}>{response.correct?'Correcta':'Incorrecta'}</Badge></div>)}</div>:<p className="mt-2 text-muted">No hay respuestas registradas para esta actividad.</p>}
                    <div className="mt-4 rounded-xl bg-wash p-3"><strong>Observaciones</strong><p className="whitespace-pre-wrap break-words text-muted">{r.notes||'Sin observaciones.'}</p></div>
                  </article>
                })}
              </section>}
            </div>
          })()}
        </>}
      </main>
    </div>
    {message&&<div role="status" className="fixed right-4 bottom-4 z-20 max-w-[calc(100%-2rem)] rounded-xl bg-ink px-4 py-3 font-semibold text-white">{message}</div>}
    {modal&&<Modal title={modal==='patient'?(editPatient?'Editar paciente':'Registrar paciente'):modal==='program'?(editProgram?'Editar programa':'Crear programa'):modal==='participants'?'Participantes del programa':modal==='session'?'Programar sesión':modal==='reminders'?'Recordatorios':modal==='account'?'Cuenta de demostración':'Detalle del registro'} close={()=>setModal(null)}>
      {modal==='patient'&&<PatientForm original={editPatient} patients={patients} save={p=>{setPatients(old=>editPatient?old.map(item=>item.id===p.id?p:item):[...old,p]);setModal(null);openPatient(p.id);notify('Perfil guardado.')}}/>}
      {modal==='program'&&<ProgramForm original={editProgram} patients={patients} save={p=>{setPrograms(old=>editProgram?old.map(item=>item.id===p.id?p:item):[...old,p]);setModal(null);notify('Programa guardado.')}}/>}
      {modal==='participants'&&editProgram&&<ParticipantsForm program={editProgram} patients={patients} save={patientIds=>{setPrograms(old=>old.map(p=>p.id===editProgram.id?{...p,patientIds}:p));setModal(null);notify('Participantes actualizados.')}}/>}
      {modal==='session'&&<SessionForm patients={patients} programs={programs} initialDate={view==='Agenda'?agendaDate:day()} save={s=>{setSessions(old=>[...old,s]);setAgendaDate('');setModal(null);go('Agenda');notify('Sesión programada.')}}/>}
      {modal==='reminders'&&<><p className="mb-4 text-muted">Sesiones pendientes con recordatorio activado en esta demostración.</p>{reminders.length?reminders.map(s=><div key={s.id} className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line p-3"><span><strong>{sessionPrograms(s)}</strong><br/>{dateText(s.date)} · {s.time} · {s.ids.map(name).join(', ')}</span><Button variant="ghost" onClick={()=>{setModal(null);setAgendaDate(s.date);go('Agenda')}}>Ver en agenda</Button></div>):<Empty>No hay recordatorios pendientes.</Empty>}</>}
      {modal==='result'&&detail&&<dl className="grid gap-3">{Object.entries({'Paciente':name(detail.patient),'Programa':programName(detail.program),'Fecha':dateText(detail.date),'Actividad':detail.activity,'Resultado':`${detail.score}%`,'Duración':`${detail.duration} min`,'Tiempo':`${Math.floor((detail.elapsedSeconds ?? detail.duration*60)/60)} min ${(detail.elapsedSeconds ?? detail.duration*60)%60} s`,'Configuración':detail.settings,'Observaciones':detail.notes||'Sin observaciones'}).map(([k,v])=><div key={k} className="rounded-xl bg-wash p-3"><dt className="font-bold">{k}</dt><dd className="whitespace-pre-wrap break-words text-muted">{v}</dd></div>)}</dl>}
      {modal==='account'&&<div className="grid gap-4"><p className="text-muted">Ana Morales · Profesional de ejemplo. Los cambios solo se conservan mientras la demostración sigue abierta.</p><Button icon="logout" variant="secondary" onClick={()=>{setModal(null);setSignedIn(false)}}>Salir de la demostración</Button></div>}
    </Modal>}
  </div>
}

function PatientForm({original,patients,save}:{original:Patient|null;patients:Patient[];save:(p:Patient)=>void}) {
  const [error,setError]=useState('')
  const [source,setSource]=useState(original?.medical?.source??'')
  const [medical,setMedical]=useState(original?.medical?.text??'')
  const file=useRef<HTMLInputElement>(null)
  function simulate(filename:string) {
    setSource(filename)
    const sample='Tipo de documento: resumen de consulta de ejemplo.\nMotivo registrado: seguimiento de rutina.\nInformación aportada: familiar acompañante.'
    setMedical(old=>old.includes(sample)?old:old?`${old}\n\n${sample}`:sample)
  }
  return <form className="grid gap-4" onSubmit={e=>{
    e.preventDefault()
    const f=new FormData(e.currentTarget)
    const name=String(f.get('name')).trim().replace(/\s+/g,' ')
    if(!name){setError('Ingresa el nombre completo.');return}
    if(patients.some(p=>p.id!==original?.id&&normalizeName(p.name)===normalizeName(name))){setError('Ya existe un paciente con ese nombre. Consulta su perfil antes de continuar.');return}
    save({id:original?.id??Date.now(),name,age:Number(f.get('age')),history:String(f.get('history')).trim(),medical:{text:medical.trim(),source,notes:String(f.get('medicalNotes')).trim()}})
  }}>
    <p className="text-muted">Usa únicamente datos ficticios en este prototipo.</p>
    <Field label="Nombre completo"><input className={input} name="name" defaultValue={original?.name} maxLength={70} required aria-invalid={!!error} aria-describedby={error?'patient-name-error':undefined} onChange={()=>setError('')}/></Field>
    {error&&<p id="patient-name-error" role="alert" className="text-[#993a67]">{error}</p>}
    <Field label="Edad en años"><input className={input} name="age" type="number" min="0" max="17" defaultValue={original?.age} required/></Field>
    <Field label="Antecedentes"><textarea className={input} name="history" defaultValue={original?.history} rows={3}/></Field>
    <fieldset className="grid gap-3 rounded-xl border border-line bg-wash p-4">
      <legend className="px-1 font-bold">Historial médico</legend>
      <p className="text-muted">Escribe el historial o prueba la carga simulada. No se envía ni se analiza ningún archivo.</p>
      <input ref={file} hidden type="file" accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png" aria-label="Elegir documento ficticio" onChange={e=>{const selected=e.currentTarget.files?.[0];if(selected)simulate(selected.name);e.currentTarget.value=''}}/>
      <div className="flex flex-wrap gap-2"><Button icon="book" variant="secondary" onClick={()=>file.current?.click()}>Subir historial médico</Button><Button variant="ghost" onClick={()=>simulate('historial-demostracion.pdf')}>Usar documento de ejemplo</Button></div>
      {source&&<div role="status" className="break-words rounded-xl bg-[#def3eb] px-3 py-2 text-[#216954]"><strong>Lectura simulada de {source}.</strong> Revisa y edita los datos de ejemplo antes de guardar.</div>}
      <Field label={source?'Detalles reconocidos (simulados)':'Escribir historial médico'}><textarea className={input} rows={source?4:3} value={medical} onChange={e=>setMedical(e.target.value)}/></Field>
      <Field label="Detalles adicionales (opcional)"><textarea className={input} name="medicalNotes" defaultValue={original?.medical?.notes} rows={2}/></Field>
    </fieldset>
    <Button type="submit">Guardar perfil</Button>
  </form>
}
function toggleId(list:number[],id:number) { return list.includes(id)?list.filter(i=>i!==id):[...list,id] }
function PatientChecklist({patients,selected,change,label}:{patients:Patient[];selected:number[];change:(next:number[])=>void;label:string}) {
  const [search,setSearch]=useState('')
  const matches=patients.filter(p=>normalizeName(p.name).includes(normalizeName(search)))
  return <fieldset className="grid gap-2 rounded-xl border border-line bg-wash p-3">
    <legend className="px-1 font-bold">{label}</legend>
    <Field label="Buscar pacientes"><input className={input} type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar por nombre"/></Field>
    <div className="max-h-48 overflow-auto">{matches.length?matches.map(p=><label key={p.id} className="flex min-h-11 items-center gap-3 rounded-lg px-2 hover:bg-white"><input type="checkbox" className="size-5 shrink-0 accent-brand" checked={selected.includes(p.id)} onChange={()=>change(toggleId(selected,p.id))}/><span className="break-all">{p.name}</span></label>):<p className="py-3 text-muted">No se encontraron pacientes.</p>}</div>
    <p className="text-muted" aria-live="polite">{selected.length} {selected.length===1?'paciente seleccionado':'pacientes seleccionados'}</p>
  </fieldset>
}
function ParticipantsForm({program,patients,save}:{program:Program;patients:Patient[];save:(ids:number[])=>void}) {
  const [ids,setIds]=useState(program.patientIds)
  return <form className="grid gap-4" onSubmit={e=>{e.preventDefault();save(ids)}}>
    <div><h3 className="break-words font-display text-lg font-extrabold">{program.name}</h3><p className="mt-1 text-muted">Marca para asociar y desmarca para quitar. Las sesiones ya programadas no se modifican.</p></div>
    <PatientChecklist patients={patients} selected={ids} change={setIds} label="Pacientes asociados"/>
    <Button type="submit">Guardar participantes</Button>
  </form>
}
function ProgramForm({original,patients,save}:{original:Program|null;patients:Patient[];save:(p:Program)=>void}) {
  const [error,setError]=useState('')
  const [patientIds,setPatientIds]=useState(original?.patientIds??[])
  return <form className="grid gap-4" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const chosen=f.getAll('activity').map(String);const name=String(f.get('name')).trim();if(!chosen.length||!name){setError('Indica un nombre y selecciona al menos una actividad.');return}save({id:original?.id??Date.now(),name,area:String(f.get('area')),kind:f.get('kind') as Mode,activities:chosen,patientIds})}}>
    <Field label="Nombre del programa"><input name="name" className={input} maxLength={80} required defaultValue={original?.name}/></Field><Field label="Modalidad"><select name="kind" className={input} defaultValue={original?.kind}><option>Individual</option><option>Grupal</option></select></Field><Field label="Área"><select name="area" className={input} defaultValue={original?.area}>{areas.map(a=><option key={a}>{a}</option>)}</select></Field><fieldset><legend className="font-bold">Actividades</legend>{activities.map(a=><label key={a} className="flex min-h-11 items-center gap-3"><input name="activity" value={a} type="checkbox" defaultChecked={original?.activities.includes(a)} className="size-5 accent-brand"/>{a}</label>)}</fieldset>
    <PatientChecklist patients={patients} selected={patientIds} change={setPatientIds} label="Asociar pacientes (opcional)"/>
    {error&&<p role="alert" className="text-[#993a67]">{error}</p>}<Button type="submit">Guardar programa</Button>
  </form>
}
function SessionForm({patients,programs,initialDate,save}:{patients:Patient[];programs:Program[];initialDate:string;save:(s:Session)=>void}) {
  const [mode,setMode]=useState<Mode|''>('')
  const [patient,setPatient]=useState(0)
  const [programIds,setProgramIds]=useState<number[]>([])
  const [groupIds,setGroupIds]=useState<number[]>([])
  const [search,setSearch]=useState('')
  const [error,setError]=useState('')
  const associated = programs.filter(p=>p.patientIds.includes(patient))
  const groupPrograms = programs.filter(p=>p.kind==='Grupal')
  const matchingPatients = patients.filter(p=>p.id===patient||normalizeName(p.name).includes(normalizeName(search)))
  return <form className="grid gap-4" onSubmit={e=>{
    e.preventDefault()
    if(!mode)return
    if(!programIds.length){setError('Selecciona al menos un programa.');return}
    if(mode==='Grupal'&&groupIds.length<2){setError('Selecciona al menos dos participantes para la sesión grupal.');return}
    const f=new FormData(e.currentTarget)
    save({id:Date.now(),ids:mode==='Grupal'?[...groupIds]:[patient],programIds:[...programIds],kind:mode,date:String(f.get('date')),time:String(f.get('time')),reminder:f.has('reminder')})
  }}>
    <fieldset className="grid grid-cols-2 gap-2"><legend className="mb-2 font-bold">Modalidad de sesión</legend>{(['Individual','Grupal'] as const).map((kind,i)=><label key={kind} className={`flex min-h-14 items-center gap-2 rounded-xl border p-2 font-bold sm:px-3 ${mode===kind?'border-brand bg-[#eee8ff] text-brand':'border-line bg-white'}`}><input className="size-4 accent-brand" type="radio" name="mode" checked={mode===kind} onChange={()=>{setMode(kind);setPatient(0);setProgramIds([]);setGroupIds([]);setSearch('');setError('')}}/><span className="hidden sm:inline-flex"><Icon name={i?'users':'book'} size={18}/></span>{kind}</label>)}</fieldset>
    {mode==='Individual'&&<>
      <div className="grid gap-2">
        <Field label="Buscar paciente"><input type="search" className={input} value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar por nombre"/></Field>
        <Field label="Paciente"><select className={input} required value={patient} onChange={e=>{setPatient(Number(e.target.value));setProgramIds([]);setError('')}}><option value={0} disabled>Selecciona un paciente</option>{matchingPatients.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
        {!matchingPatients.length&&<p className="text-muted">No se encontraron pacientes.</p>}
      </div>
      {patient>0&&<fieldset className="grid gap-1 rounded-xl border border-line bg-wash p-3"><legend className="px-1 font-bold">Programas asociados</legend>{associated.length?<><p className="text-muted">Selecciona uno o varios programas para esta sesión.</p>{associated.map(p=><label key={p.id} className="flex min-h-11 items-center gap-2"><input type="checkbox" className="size-5 shrink-0 accent-brand" checked={programIds.includes(p.id)} onChange={()=>{setProgramIds(toggleId(programIds,p.id));setError('')}}/><span className="min-w-0 flex-1 break-words">{p.name}</span><Badge tone={p.kind==='Grupal'?1:0}>{p.kind}</Badge></label>)}</>:<p className="text-muted">Este paciente no tiene programas asociados. Puedes asociarlos desde Programas.</p>}</fieldset>}
    </>}
    {mode==='Grupal'&&<>
      <Field label="Programa grupal"><select className={input} required value={programIds[0]??0} onChange={e=>{const p=groupPrograms.find(p=>p.id===Number(e.target.value));setProgramIds(p?[p.id]:[]);setGroupIds(p?[...p.patientIds]:[]);setError('')}}><option value={0} disabled>Selecciona un programa grupal</option>{groupPrograms.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
      {!!programIds.length&&<div className="grid gap-2"><p className="text-muted">Los pacientes del programa aparecen preseleccionados. Marca o desmarca nombres para esta sesión sin cambiar el programa.</p><PatientChecklist key={programIds[0]} patients={patients} selected={groupIds} change={ids=>{setGroupIds(ids);setError('')}} label="Participantes de esta sesión"/></div>}
    </>}
    {mode&&<><div className="grid gap-3 sm:grid-cols-2"><Field label="Fecha"><input type="date" className={input} name="date" min={day()} defaultValue={initialDate>=day()?initialDate:day()} required/></Field><Field label="Hora"><input type="time" className={input} name="time" defaultValue="09:00" required/></Field></div><label className="flex min-h-11 items-center gap-3"><input name="reminder" defaultChecked type="checkbox" className="size-5 accent-brand"/> Mostrar recordatorio en el prototipo</label>{error&&<p role="alert" className="text-[#993a67]">{error}</p>}<Button type="submit">Confirmar sesión</Button></>}
  </form>
}

const choices = [
  {label:'Círculo',color:'#7852d6',symbol:'●',colorName:'morado'},
  {label:'Cuadrado',color:'#26735d',symbol:'■',colorName:'verde'},
  {label:'Triángulo',color:'#a75318',symbol:'▲',colorName:'naranja'},
  {label:'Estrella',color:'#a64278',symbol:'★',colorName:'rosa'},
]
function Kiosk({session,sessions,programs,name,choose,exit,save,schedule}:{session:Session|null;sessions:Session[];programs:Program[];name:(id:number)=>string;choose:(s:Session|null)=>void;exit:()=>void;save:(items:Result[])=>void;schedule:()=>void}) {
  const [step,setStep]=useState(session?'confirm':'select')
  const [activity,setActivity]=useState('')
  const [activityProgram,setActivityProgram]=useState<number|null>(null)
  const [preferences,setPreferences]=useState<Record<number,{level:string;hints:boolean}>>({})
  const [settings,setSettings]=useState(false)
  const [leave,setLeave]=useState(false)
  const [round,setRound]=useState(0)
  const [picked,setPicked]=useState<number|null>(null)
  const [participant,setParticipant]=useState(0)
  const [start,setStart]=useState(Date.now())
  const [logs,setLogs]=useState<Record<string,Result>>({})
  const [attempts,setAttempts]=useState<Record<number,{count:number;correct:number}>>({})
  const [changes,setChanges]=useState<Record<number,string[]>>({})
  const [responses,setResponses]=useState<Record<number,SessionResponse[]>>({})
  const selectedPrograms=(session?.programIds??[]).flatMap(id=>programs.filter(p=>p.id===id))
  const programsLabel=selectedPrograms.map(p=>p.name).join(' · ')
  const ids=session?.ids??[]
  const participantId=ids[participant]
  const {level,hints}=preferences[participantId]??{level:'Inicial',hints:true}
  const target=round%(level==='Intermedio'?4:3)
  const transition=(next:string)=>{setStep(next);window.scrollTo(0,0)}
  const settingsFor=(id:number)=>{
    const p=preferences[id]??{level:'Inicial',hints:true}
    return `Nivel ${p.level.toLowerCase()} · Apoyo visual ${p.hints?'activado':'desactivado'}`
  }
  const settingsLog=(id:number)=>[...new Set([...(changes[id]??[]),settingsFor(id)])].join(' → ')
  function record(e:FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if(!session||activityProgram===null)return
    const f=new FormData(e.currentTarget)
    const elapsedSeconds=Math.max(1,Math.floor((Date.now()-start)/1000))
    const items=ids.map(id=>({id:`${session.id}-${id}-${start}`,session:session.id,patient:id,program:activityProgram,date:session.date,activity,score:Number(f.get(`score-${id}`)),duration:Number(f.get(`duration-${id}`)),elapsedSeconds,responses:responses[id]??[],notes:String(f.get(`notes-${id}`)).trim(),settings:settingsLog(id)}))
    setLogs(old=>({...old,...Object.fromEntries(items.map(r=>[r.id,r]))}));transition('summary')
  }
  return <div className="min-h-dvh bg-[#f6f2ff]"><header className="flex min-h-[76px] flex-wrap items-center justify-between gap-3 border-b border-line bg-white px-4 sm:px-8"><Logo/><div className="flex flex-wrap items-center gap-2"><Badge>Modo kiosco</Badge><Button variant="secondary" onClick={()=>Object.keys(logs).length||['play','record'].includes(step)?setLeave(true):exit()}>Volver a la web</Button></div></header>
    <main key={step} className="mx-auto grid max-w-4xl animate-arrive gap-5 px-4 py-8 sm:py-12">
      {step==='select'&&<><Heading title="Sesiones de hoy" text="Elige una sesión pendiente de hoy para empezar las actividades."/><section className={`${card} grid gap-3 p-5`}>{sessions.length?sessions.map(s=><button key={s.id} onClick={()=>{choose(s);transition('confirm')}} className="flex min-h-16 items-center gap-3 rounded-xl border border-line p-3 text-left hover:bg-wash"><Tile icon="calendar"/><span className="min-w-0 flex-1 break-words"><strong className="block">{s.ids.map(name).join(', ')}</strong><span className="text-muted">{s.programIds.map(id=>programs.find(p=>p.id===id)?.name).join(' · ')} · {s.time}</span></span><Icon name="chevron"/></button>):<Empty>No hay sesiones pendientes para hoy.</Empty>}<div><Button onClick={schedule} variant="secondary" icon="plus">Programar una sesión en la web</Button></div></section></>}
      {step==='confirm'&&<><Heading title="Confirma la sesión" text="Comprueba los participantes y los programas de esta sesión."/><section className={`${card} grid gap-4 p-6`}><div><Badge tone={1}>{session?.kind}</Badge></div><h2 className="break-words font-display text-2xl font-extrabold">{programsLabel}</h2>{ids.map((id,i)=><div key={id} className="flex items-center gap-3"><Avatar name={name(id)} tone={i}/><strong>{name(id)}</strong></div>)}<div className="flex flex-wrap gap-3"><Button variant="secondary" onClick={()=>{choose(null);transition('select')}}>Cambiar sesión</Button><Button icon="arrow" onClick={()=>transition('activities')}>Confirmar y continuar</Button></div></section></>}
      {step==='activities'&&<><Heading title="Elige una actividad" text="Las actividades se agrupan por programa."/>
        {selectedPrograms.map(p=><section key={p.id} className="grid gap-2"><h2 className="break-words font-display text-lg font-extrabold">{p.name}</h2><div className="grid gap-3 sm:grid-cols-2">{p.activities.map((a,i)=><button key={a} onClick={()=>{setActivity(a);setActivityProgram(p.id);setAttempts({});setChanges({});setResponses({});setParticipant(0);setRound(0);setPicked(null);setStart(Date.now());transition('play')}} className={`${card} flex min-h-24 items-center gap-3 p-4 text-left hover:border-brand`}><Tile icon={i%2?'spark':'play'} tone={i}/><strong className="flex-1 text-lg">{a}</strong><Icon name="chevron"/></button>)}</div></section>)}
        <div><Button variant="secondary" onClick={()=>transition(Object.keys(logs).length?'summary':'confirm')}>Volver</Button></div></>}
      {step==='play'&&<><Heading title={activity} text={`Turno de ${name(ids[participant]??ids[0])}`} action={<Button variant="secondary" icon="sliders" onClick={()=>setSettings(true)}>Controles profesionales</Button>}/><section className={`${card} grid justify-items-center gap-5 p-5 text-center sm:p-8`}><div className="grid min-h-24 place-items-center gap-2"><h2 className="font-display text-2xl font-extrabold">{activity===activities[0]?`Toca la figura de color ${choices[target].colorName}`:activity===activities[1]?`Encuentra: ${choices[target].label.toLowerCase()}`:'Encuentra la figura igual'}</h2>{(hints||activity===activities[2])&&<span className="text-5xl leading-none" style={{color:choices[target].color}} aria-label={choices[target].label}>{choices[target].symbol}</span>}</div><div className="grid w-full max-w-xl grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(110px,1fr))]">{choices.slice(0,level==='Intermedio'?4:3).map((c,i)=><button key={c.label} aria-label={`${c.label}, color ${c.colorName}`} disabled={picked!==null} onClick={()=>{setPicked(i);const id=ids[participant];setAttempts(old=>({...old,[id]:{count:(old[id]?.count??0)+1,correct:(old[id]?.correct??0)+Number(i===target)}}));const prompt=activity===activities[0]?`Tocar la figura de color ${choices[target].colorName}`:activity===activities[1]?`Encontrar: ${choices[target].label.toLowerCase()}`:'Encontrar la figura igual';setResponses(old=>({...old,[id]:[...(old[id]??[]),{prompt,answer:c.label,correct:i===target}]}))}} className={`grid min-h-24 place-items-center rounded-2xl border-2 bg-wash py-4 text-5xl leading-none ${picked===i?'border-brand':'border-line hover:border-brand'}`} style={{color:c.color}}>{c.symbol}</button>)}</div><p aria-live="polite" className="min-h-6 font-bold">{picked===null?'Elige una opción.':picked===target?'¡Lo encontraste!':'Sigamos con otra figura.'}</p><div className="flex flex-wrap justify-center gap-3">{picked!==null&&<Button icon="arrow" onClick={()=>{setRound(round+1);setPicked(null)}}>Siguiente figura</Button>}{ids.length>1&&<Button variant="secondary" onClick={()=>{setParticipant((participant+1)%ids.length);setRound(round+1);setPicked(null)}}>Cambiar turno</Button>}<Button variant="secondary" onClick={()=>transition('record')}>Finalizar actividad</Button></div></section></>}
      {step==='record'&&<><Heading title="Registrar resultados" text="Revisa y registra el resultado de cada participante."/><form onSubmit={record} className="grid gap-4">{ids.map(id=><section key={id} className={`${card} grid gap-4 p-5`}><h2 className="font-display text-xl font-extrabold">{name(id)}</h2><div className="grid gap-4 sm:grid-cols-2"><Field label="Resultado (%)"><input className={input} name={`score-${id}`} type="number" min={0} max={100} required defaultValue={attempts[id]?.count?Math.round(attempts[id].correct*100/attempts[id].count):undefined}/></Field><Field label="Duración (minutos)"><input className={input} name={`duration-${id}`} type="number" min={1} required defaultValue={Math.max(1,Math.round((Date.now()-start)/60000))}/></Field></div><Field label="Observaciones y notas"><textarea className={input} name={`notes-${id}`} rows={3} placeholder="Notas del profesional"/></Field><p className="text-muted">{settingsLog(id)}</p></section>)}<div className="flex flex-wrap gap-3"><Button variant="secondary" onClick={()=>transition('play')}>Volver a la actividad</Button><Button type="submit" icon="check">Confirmar resultados</Button></div></form></>}
      {step==='summary'&&<><Heading title="Resumen de la sesión" text="Cada resultado se guardará en el historial del participante con su programa correspondiente."/><section className={`${card} grid gap-3 p-5`}><h2 className="break-words font-display text-xl font-extrabold">{programsLabel}</h2>{Object.values(logs).map(r=><div key={r.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-wash p-3"><span className="min-w-0 break-words"><strong>{name(r.patient)}</strong><br/>{selectedPrograms.find(p=>p.id===r.program)?.name} · {r.activity} · {r.duration} min</span><Badge tone={1}>{r.score}%</Badge></div>)}<div className="mt-3 flex flex-wrap gap-3"><Button variant="secondary" onClick={()=>transition('activities')}>Elegir otra actividad</Button><Button icon="check" onClick={()=>save(Object.values(logs))}>Finalizar y guardar sesión</Button></div></section></>}
    </main>
    {settings&&<Modal title="Controles profesionales" close={()=>setSettings(false)}><form className="grid gap-4" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const next=String(f.get('level'));const help=f.has('hints');if(next!==level||help!==hints){setChanges(old=>({...old,[participantId]:[...(old[participantId]??[]),settingsFor(participantId)]}));setPreferences(old=>({...old,[participantId]:{level:next,hints:help}}));setPicked(null)}setSettings(false)}}><p className="text-muted">Ajustes para {name(participantId)} durante esta sesión.</p><Field label="Nivel de la actividad"><select name="level" className={input} defaultValue={level}><option>Inicial</option><option>Intermedio</option></select></Field><label className="flex min-h-11 items-center gap-3"><input name="hints" type="checkbox" defaultChecked={hints} className="size-5 accent-brand"/> Mostrar apoyo visual</label><Button type="submit">Aplicar cambios</Button></form></Modal>}
    {leave&&<Modal title="¿Salir de la sesión?" close={()=>setLeave(false)}><p className="mb-5 text-muted">Los resultados y ajustes de esta sesión no se guardarán si sales ahora.</p><div className="flex flex-wrap gap-3"><Button variant="secondary" onClick={()=>setLeave(false)}>Continuar sesión</Button><Button onClick={exit}>Salir sin guardar</Button></div></Modal>}
  </div>
}
