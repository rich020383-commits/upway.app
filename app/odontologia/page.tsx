import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  CalendarDays,
  Clock,
  Database,
  FileText,
  Handshake,
  Home,
  LayoutDashboard,
  MapPin,
  PhoneCall,
  PhoneIncoming,
  ShieldCheck,
  Target,
  Timer,
  TrendingUp,
  UserCheck,
  Wallet,
} from 'lucide-react';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Sophie para odontologÃ­a â€” atiende, califica y agenda citas dentales 24/7 | Upway',
  description:
    'Sophie contesta las llamadas de tu consultorio odontolÃ³gico 24/7, califica al paciente, agenda la cita sobre tu agenda real y hace seguimiento. Datos conformes y auditables, listos para tu historia clÃ­nica digital.',
  keywords: [
    'agente de voz dental',
    'IA para odontologÃ­a',
    'contestar llamadas consultorio dental',
    'agendar citas dentales automÃ¡ticamente',
    'calificaciÃ³n de pacientes odontologÃ­a',
  ],
  alternates: { canonical: '/odontologia' },
  openGraph: {
    title: 'Sophie para odontologÃ­a â€” atiende, califica y agenda citas dentales 24/7',
    description:
      'Agente de voz con IA que contesta a tus pacientes 24/7, califica con tus criterios, agenda la cita y deja el dato listo y auditable para tu equipo.',
    url: '/odontologia',
    type: 'website',
  },
};

const problemas = [
  {
    title: 'La cita se pierde en el primer timbre',
    text: 'Si nadie contesta cuando el paciente llama por dolor o por una limpieza, se va con la competencia. Cada llamada sin respuesta es un tratamiento que deja de agendarse.',
    icon: PhoneCall,
  },
  {
    title: 'El 62% de las llamadas llega fuera de horario',
    text: 'Noche, madrugada o fin de semana: si depende solo de recepciÃ³n humana, ese paciente espera hasta el lunes o se enfÃ­a. Es un hueco estructural del consultorio.',
    icon: PhoneIncoming,
  },
  {
    title: 'Citas que se olvidan o se cruzan',
    text: 'Agendar por WhatsApp o notas sueltas termina en citas solapadas, pacientes que no aparecen y agenda vacÃ­a en los huecos.',
    icon: CalendarCheck2,
  },
  {
    title: 'El dato clÃ­nico queda suelto',
    text: 'TelÃ©fono, motivo de consulta y tratamiento pendiente quedan en papel o en la cabeza de la recepcionista. Sin rastro, sin auditorÃ­a, sin historia clÃ­nica digital.',
    icon: ShieldCheck,
  },
];

const capacidad = [
  {
    title: 'Atiende la lÃ­nea dental',
    text: 'Responde las llamadas entrantes 24/7 con voz natural, retoma el hilo de cada paciente y nunca deja el tono ocupado.',
    icon: PhoneCall,
  },
  {
    title: 'Califica el motivo de consulta',
    text: 'Toma tipo de tratamiento (limpieza, ortodoncia, implante, urgencia), disponibilidad y urgencia segÃºn los criterios que tÃº definas, antes de pasar el dato a la recepciÃ³n.',
    icon: FileText,
  },
  {
    title: 'Agenda sobre tu agenda real',
    text: 'Coordina la cita sobre tu disponibilidad, aparta el cupo mientras habla y envÃ­a la confirmaciÃ³n al paciente.',
    icon: CalendarCheck2,
  },
  {
    title: 'Confirma y recuerda',
    text: 'EnvÃ­a recordatorios previos a la cita, confirma asistencia y reagenda cuando el paciente no aparece.',
    icon: Clock,
  },
  {
    title: 'Escala a tu equipo',
    text: 'Cuando el caso lo pide (urgencia, presupuesto, cambio de plan), transfiere a tu recepcionista o dentista con todo el contexto.',
    icon: UserCheck,
  },
  {
    title: 'Deja trazabilidad',
    text: 'Cada llamada queda registrada con usuario, rol, fecha y hora: auditable y conforme al tratamiento de datos.',
    icon: ShieldCheck,
  },
];

const casos = [
  { de: 'Dolor de muela a las 11 p. m.', a: 'Cita de urgencia agendada para maÃ±ana' },
  { de: 'Consulta por limpieza', a: 'Paciente calificado con tipo de tratamiento y hora' },
  { de: 'Paciente que no confirma', a: 'Cita reagendada sin fricciÃ³n' },
  { de: 'Pregunta por implantes', a: 'Ficha lista para el odontÃ³logo' },
];

const captura = [
  {
    title: 'CatÃ¡logos cerrados, nunca texto libre',
    text: 'Tipo de tratamiento, zona de la boca y rango de presupuesto se eligen de listas. Si un dato no es claro, Sophie vuelve a preguntar: no lo adivina.',
  },
  {
    title: 'Doble confirmaciÃ³n con el paciente',
    text: 'El telÃ©fono se relee en la llamada y el motivo de consulta se repite antes de agendar. Cada correcciÃ³n queda registrada con evidencia.',
  },
  {
    title: 'AuditorÃ­a con usuario, rol, fecha y hora',
    text: 'Cada acceso y cada ajuste sobre el dato del paciente quedan trazados, con tratamiento de datos bajo la Ley 1581 y encargo registrado.',
  },
];

const panelDatos = [
  {
    title: 'Historial por llamada',
    text: 'Cada contacto con su grabaciÃ³n, su transcripciÃ³n y los datos que dejÃ³ el paciente.',
    icon: FileText,
  },
  {
    title: 'ExportaciÃ³n estructurada',
    text: 'Consolidado descargable para cargar en tu historia clÃ­nica digital o software de gestiÃ³n.',
    icon: LayoutDashboard,
  },
  {
    title: 'Datos conformes',
    text: 'CatÃ¡logos cerrados, doble confirmaciÃ³n y evidencia de cada cambio en el dato del paciente.',
    icon: BadgeCheck,
  },
  {
    title: 'Estados y seguimiento',
    text: 'Nuevo, contactado, cita agendada, asistiÃ³, faltÃ³ y pendiente de decisiÃ³n.',
    icon: CalendarDays,
  },
];

const aporte = [
  {
    title: 'NingÃºn paciente se queda sin respuesta',
    text: 'Cada llamada entrante se atiende, a cualquier hora y en temporada alta.',
  },
  {
    title: 'Citas que sÃ­ ocurren',
    text: 'ConfirmaciÃ³n y recordatorios sobre la misma agenda, sin llamadas manuales del equipo.',
  },
  {
    title: 'El odontÃ³logo llega con contexto',
    text: 'Motivo, tratamiento y urgencia ya estÃ¡n escritos antes del primer contacto humano.',
  },
  {
    title: 'Menos trabajo administrativo',
    text: 'El dato llega estructurado a tu sistema: tu equipo deja de retranscribir y de perseguir hojas de cÃ¡lculo.',
  },
  {
    title: 'Seguridad y trazabilidad',
    text: 'Cada acceso y cada correcciÃ³n con usuario, rol, fecha y hora.',
  },
];

const segmentos = [
  { title: 'OdontologÃ­a general', icon: Home },
  { title: 'Ortodoncia', icon: MapPin },
  { title: 'ImplantologÃ­a', icon: Handshake },
  { title: 'EstÃ©tica dental', icon: LayoutDashboard },
  { title: 'OdontopediatrÃ­a', icon: UserCheck },
  { title: 'Urgencias dentales', icon: Wallet },
];

export default function OdontologiaPage() {
  return (
    <main className="min-h-screen bg-white font-sans text-[#0d3168] selection:bg-[#11b7b1] selection:text-white">
      <header className="sticky top-0 z-50 border-b border-[#edf3f8] bg-white/90 backdrop-blur-md">
        <div className="upway-topbar mx-auto flex w-full max-w-[1180px] items-center justify-between px-5 md:px-[5%]">
          <Link href="/" className="flex items-center gap-3" aria-label="Volver a Upway">
            <span className="inline-flex items-center overflow-hidden rounded-2xl bg-black px-4 py-2 shadow-lg">
              <Image
                src="/upway.png"
                alt="Upway"
                width={1000}
                height={667}
                quality={90}
                sizes="160px"
                className="h-7 w-auto object-contain md:h-8"
              />
            </span>
            <span className="hidden text-[13px] font-bold tracking-[-0.4px] text-[#0ba9a9] sm:inline">
              OdontologÃ­a
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/odontologia/caso"
              className="inline-flex items-center gap-2 rounded-full border border-[#b8cce3] bg-white px-4 py-2 text-[12px] font-bold text-[#0c3775] transition hover:border-[#9fc6ee]"
            >
              <FileText className="h-3.5 w-3.5" />
              Mi caso
            </Link>
            <Link
              href="/"
              className="hidden rounded-full border border-[#dce9f4] bg-white px-4 py-2 text-[12px] font-bold text-[#0d3168] transition hover:border-[#9fc6ee] lg:inline-flex"
            >
              Volver a Upway
            </Link>
            <Link
              href="/odontologia/precios"
              className="inline-flex items-center gap-2 rounded-full bg-[#0c3775] px-[18px] py-[10px] text-[12px] font-bold text-white shadow-md transition hover:bg-[#092a5c] md:px-[23px] md:text-[13px]"
            >
              Ver planes
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1180px] px-5 md:px-[5%]">
        <section className="relative bg-[radial-gradient(circle_at_80%_20%,_#e8fbfa,_transparent_45%)] pb-[35px] pt-[45px] md:pb-[45px] md:pt-[70px]">
          <div className="max-w-[860px]">
            <div className="mb-[17px] inline-flex items-center gap-2 rounded-full border border-[#bfe9e6] bg-[#effbfa] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0d8a88]">
              Sophie Â· Empleado Digital de voz Â· OdontologÃ­a
            </div>
            <h1 className="font-display text-[35px] font-extrabold leading-[1.06] tracking-[-2px] md:text-[52px] md:tracking-[-2.6px]">
              NingÃºn paciente de tu consulta se queda sin responder.{' '}
              <em className="not-italic text-[#11b4b0]">Atiende, califica y agenda citas dentales.</em>
            </h1>
            <p className="mt-[22px] max-w-[720px] text-[16px] leading-[1.65] text-[#49698f]">
              Sophie contesta las llamadas de tu consultorio odontolÃ³gico 24/7, califica al paciente con los criterios que
              tÃº definas, agenda la cita sobre tu agenda real â€”mientras habla aparta el horarioâ€” y hace seguimiento hasta
              dejar el dato listo para tu equipo. Cuando el caso lo pide, escala al odontÃ³logo con todo el contexto.
            </p>
            <div className="my-[26px] flex flex-col gap-3 sm:flex-row">
              <Link
                href="/odontologia/precios"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0c3775] px-[23px] py-[14px] text-[13px] font-bold text-white transition hover:bg-[#092a5c] hover:shadow-[0_22px_48px_rgba(12,55,117,0.42)]"
              >
                Ver planes y precios
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login?segment=odontologia"
                className="inline-flex items-center justify-center rounded-full border border-[#b8cce3] bg-white px-[23px] py-[14px] text-[13px] font-bold text-[#0c3775] transition hover:bg-slate-50 hover:shadow-[0_22px_48px_rgba(12,55,117,0.22)]"
              >
                Activar mi operaciÃ³n
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-[18px] text-[10px] font-semibold uppercase tracking-wide text-[#315982] sm:flex sm:flex-wrap sm:gap-[20px]">
              <span className="flex items-center gap-1.5 text-[#0ba9a9]"><PhoneCall className="h-3.5 w-3.5" /> Voz IA 24/7</span>
              <span className="flex items-center gap-1.5 text-[#0ba9a9]"><CalendarCheck2 className="h-3.5 w-3.5" /> Agenda sobre tu consulta</span>
              <span className="flex items-center gap-1.5 text-[#0ba9a9]"><ShieldCheck className="h-3.5 w-3.5" /> Datos conformes y auditables</span>
              <span className="flex items-center gap-1.5 text-[#0ba9a9]"><UserCheck className="h-3.5 w-3.5" /> Escalamiento a tu odontÃ³logo</span>
            </div>
            <p className="mt-[22px] max-w-[720px] text-[13px] font-medium leading-[1.6] text-[#55718f]">
              ImplementaciÃ³n white-glove: Upway conecta la voz dedicada y la deja operando. TÃº no tocas consolas ni tokens.
            </p>
          </div>
          <div className="mt-[20px] flex justify-center">
            <Image
              src="/odontologa.png"
              alt="Upway Odontología"
              width={600}
              height={300}
              quality={90}
              className="w-full max-w-[600px] rounded-[30px] block shadow-[0_20px_50px_rgba(11,169,169,0.25)]"
            />
          </div>
        </section>

        <section className="py-[30px] md:py-[45px]">
          <div className="mb-[17px] text-[13px] font-bold text-[#0ba9a9]">Lo que se pierde cuando nadie contesta</div>
          <h2 className="font-display text-[26px] font-extrabold leading-[1.12] tracking-[-1.5px] md:text-[35px]">
            El paciente ya estÃ¡ llamando. El problema es cuÃ¡ndo se responde.
          </h2>
          <div className="mt-[30px] grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-4">
            {problemas.map(({ title, text, icon: Icon }) => (
              <div
                key={title}
                className="rounded-[17px] border border-[#e0edf6] bg-white p-[20px] shadow-[0_8px_25px_#153f6810] transition hover:-translate-y-1 hover:border-[#9fc6ee] hover:shadow-[0_12px_30px_#153f6820]"
              >
                <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#e7fbfa] text-[#079fa0]">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="my-[15px] mb-[7px] text-[14px] font-bold text-[#0d3168]">{title}</h3>
                <p className="text-[12px] font-medium leading-[1.6] text-[#55718f]">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-[30px] md:py-[45px]">
          <div className="mb-[17px] text-[13px] font-bold text-[#0ba9a9]">Capacidad operativa</div>
          <h2 className="font-display text-[26px] font-extrabold leading-[1.12] tracking-[-1.5px] md:text-[35px]">
            Sophie no solo responde. Trabaja.
          </h2>
          <div className="mt-[30px] grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-3">
            {capacidad.map(({ title, text, icon: Icon }) => (
              <div
                key={title}
                className="rounded-[17px] border border-[#e0edf6] bg-white p-[22px] shadow-[0_8px_25px_#153f6810] transition hover:-translate-y-1 hover:border-[#9fc6ee] hover:shadow-[0_12px_30px_#153f6820]"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#e7fbfa] text-[#079fa0]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#0d3168]">{title}</h3>
                </div>
                <p className="mt-[13px] text-[12px] font-medium leading-[1.6] text-[#55718f]">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-[30px] md:py-[45px]">
          <div className="mb-[17px] text-[13px] font-bold text-[#0ba9a9]">Del mensaje a la cita</div>
          <h2 className="font-display text-[26px] font-extrabold leading-[1.12] tracking-[-1.5px] md:text-[35px]">
            Una llamada puede convertirse en:
          </h2>
          <div className="mt-[30px] grid gap-[12px] md:grid-cols-2">
            {casos.map(({ de, a }) => (
              <div
                key={de}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[17px] border border-[#e0edf6] bg-white px-[20px] py-[16px] shadow-[0_8px_25px_#153f6810]"
              >
                <span className="text-[12px] font-medium text-[#64809c]">{de}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#0ba9a9]" />
                <span className="text-right text-[12px] font-bold text-[#0d3168]">{a}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="captura" className="my-[30px] rounded-[30px] bg-[linear-gradient(120deg,#0d3168,#0b6a72)] p-[30px] text-white md:my-[50px] md:p-[55px]">
          <div className="grid grid-cols-1 items-start gap-[45px] lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-[17px] text-[13px] font-bold text-[#50e1d5]">Captura de datos conforme</div>
              <h2 className="font-display mb-[18px] text-[35px] font-extrabold leading-[1.12] tracking-[-1.5px]">
                El dato del paciente, correcto desde el primer contacto.
              </h2>
              <p className="font-medium leading-[1.6] text-white/85">
                La mayorÃ­a de las citas dentales que se pierden nacen de datos mal tomados: un telÃ©fono incompleto, un
                motivo de consulta dicho de memoria, un tratamiento anotado a mano. Sophie captura el dato con catÃ¡logos
                cerrados sobre tu operaciÃ³n real â€”tipo de tratamiento, zona de la boca, urgenciaâ€”, confirma cada dato con
                el paciente y deja evidencia trazable de cada correcciÃ³n.
              </p>
              <p className="mt-[14px] text-[13px] font-medium leading-[1.6] text-white/80">
                Tu consulta conserva el diagnÃ³stico y el tratamiento; Upway garantiza que el dato capturado llegue
                estructurado, validado y auditable a tu historia clÃ­nica digital.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-[14px]">
              {captura.map(({ title, text }) => (
                <article key={title} className="rounded-[17px] border border-white/15 bg-white/10 p-[18px]">
                  <h3 className="mb-[6px] text-[14px] font-bold">{title}</h3>
                  <p className="text-[12px] leading-[1.55] text-white/75">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="panel" className="my-[30px] rounded-[30px] bg-[#f5fbff] p-[30px] md:my-[50px] md:p-[55px]">
          <div className="grid grid-cols-1 items-start gap-[45px] lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <div className="mb-[17px] text-[13px] font-bold text-[#0ba9a9]">Panel de datos auditables</div>
              <h2 className="font-display mb-[18px] text-[35px] font-extrabold leading-[1.12] tracking-[-1.5px] text-[#0d3168]">
                El paciente conforme, listo para tu historia clÃ­nica.
              </h2>
              <p className="font-medium leading-[1.6] text-[#55718f]">
                La agenda y la captura son nuestras, asÃ­ que todo lo que ocurre en una llamada queda registrado en un panel
                que tu consulta puede auditar: quiÃ©n llamÃ³, quÃ© buscaba, quÃ© se agendÃ³ y quÃ© se corrigiÃ³. Desde ahÃ­ la
                informaciÃ³n sale estructurada hacia tu software de gestiÃ³n o historia clÃ­nica digital.
              </p>
              <div className="mt-[22px] rounded-[18px] border border-[#dce9f4] bg-white p-[18px]">
                <div className="flex items-center gap-2 text-[12px] font-bold text-[#0d3168]">
                  <Database className="h-4 w-4 text-[#0ba9a9]" /> Sin retranscribir
                </div>
                <p className="mt-[9px] text-[12px] font-medium leading-[1.6] text-[#55718f]">
                  Tu equipo deja de pasar llamadas a mano al sistema. Cada paciente llega con los campos completos,
                  validados contra catÃ¡logos cerrados y con su historial de cambios.
                </p>
              </div>
              <p className="mt-[16px] text-[12px] font-medium leading-[1.6] text-[#64809c]">
                Upway responde por el dato capturado, validado y auditable que entrega. El diagnÃ³stico, el tratamiento y el
                cierre siguen a cargo de tu equipo clÃ­nico.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              {panelDatos.map(({ title, text, icon: Icon }) => (
                <article
                  key={title}
                  className="rounded-[17px] border border-[#e0edf6] bg-white p-[18px] transition hover:-translate-y-0.5 hover:border-[#9fc6ee] hover:shadow-[0_12px_30px_#153f6820]"
                >
                  <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#e7fbfa] text-[#079fa0]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-[13px] mb-[6px] text-[13px] font-bold text-[#0d3168]">{title}</h3>
                  <p className="text-[12px] font-medium leading-[1.6] text-[#55718f]">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto my-[55px] grid max-w-[1180px] grid-cols-1 items-center gap-[60px] px-5 md:my-[80px] md:grid-cols-[0.7fr_1.3fr] md:px-[5%]">
          <div className="rounded-[28px] border border-[#dce9f4] bg-[#f7fbff] p-[22px] shadow-[0_20px_45px_#173e6815]">
            <div className="mb-[15px] flex items-center justify-between gap-3">
              <div className="text-[13px] font-extrabold text-[#0d3168]">
                UPWAY <small className="tracking-[1px] text-[#10a9aa]">ODONTOLOGÃA</small>
              </div>
              <span className="rounded-full border border-[#dce9f4] bg-white px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wide text-[#7b93ab]">
                Vista ilustrativa
              </span>
            </div>
            <div className="rounded-[14px] border border-[#e0edf6] bg-white p-[14px]">
              <div className="mb-[10px] text-[10px] font-bold uppercase tracking-wide text-[#7b93ab]">Paciente conforme</div>
              <p className="my-[6px] rounded-[8px] border border-[#e8f0f8] bg-[#f7fbff] p-[7px_9px] text-[10px] text-[#31547f]">
                <b className="text-[#0d3168]">Paciente:</b> MarÃ­a GÃ³mez
              </p>
              <p className="my-[6px] rounded-[8px] border border-[#e8f0f8] bg-[#f7fbff] p-[7px_9px] text-[10px] text-[#31547f]">
                <b className="text-[#0d3168]">Tratamiento:</b> Limpieza dental Â· <b className="text-[#0d3168]">Urgencia:</b> Esta semana
              </p>
              <p className="my-[6px] rounded-[8px] border border-[#e8f0f8] bg-[#f7fbff] p-[7px_9px] text-[10px] text-[#31547f]">
                <b className="text-[#0d3168]">TelÃ©fono:</b> +57 300 123 4567
              </p>
              <p className="my-[6px] rounded-[8px] border border-[#d7f5f2] bg-[#e7fbfa] p-[7px_9px] text-[10px] font-semibold text-[#0d8a88]">
                âœ“ Cita agendada Â· jueves 10:00am Â· odontÃ³logo asignado
              </p>
            </div>
            <p className="mt-[12px] text-[11px] font-medium leading-[1.6] text-[#64809c]">
              Cada campo se capturÃ³ con catÃ¡logo cerrado, se confirmÃ³ en la llamada y quedÃ³ auditado con fecha y hora.
            </p>
          </div>
          <div>
            <div className="mb-[17px] text-[13px] font-bold text-[#0ba9a9]">Beneficios reales para tu consulta</div>
            <h2 className="font-display mb-[18px] text-[35px] font-extrabold leading-[1.12] tracking-[-1.5px] text-[#0d3168]">
              Una soluciÃ³n pensada en la operaciÃ³n odontolÃ³gica.
            </h2>
            <div className="grid grid-cols-1 gap-[25px] sm:grid-cols-2">
              {aporte.map(({ title, text }) => (
                <article key={title} className="py-[15px]">
                  <b className="text-[#0d3168]">{title}</b>
                  <p className="my-[7px] text-[12px] font-medium text-[#55718f]">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="segmentos" className="bg-[#f4faff] px-[5%] py-[55px] md:py-[65px] text-center">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-[17px] text-[13px] font-bold text-[#0ba9a9]">Segmentos que atendemos</div>
            <h2 className="font-display mx-auto max-w-[720px] text-[26px] font-extrabold leading-[1.12] tracking-[-1.5px] text-[#0d3168] md:text-[35px]">
              Distintos tratamientos, la misma atenciÃ³n sin huecos.
            </h2>
            <p className="mx-auto mt-[16px] max-w-[680px] text-[13px] font-medium leading-[1.7] text-[#55718f]">
              Sophie se configura con la operaciÃ³n real de tu consulta: sus tratamientos, sus horarios, sus reglas de
              calificaciÃ³n y su forma de agendar. Estos son los modelos con los que trabaja hoy.
            </p>
            <div className="mt-[32px] grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-3">
              {segmentos.map(({ title, icon: Icon }) => (
                <div
                  key={title}
                  className="flex items-center gap-3 rounded-[17px] border border-[#e0edf6] bg-white p-[18px] text-left transition hover:-translate-y-0.5 hover:border-[#9fc6ee] hover:shadow-[0_12px_30px_#153f6820]"
                >
                  <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[#e7fbfa] text-[#079fa0]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[13px] font-bold text-[#0d3168]">{title}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-[30px] md:py-[45px]">
          <div className="rounded-[24px] border border-[#e0edf6] bg-[#f7fbff] p-[26px] md:p-[36px]">
            <div className="flex items-start gap-4">
              <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[#e7fbfa] text-[#079fa0]">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div>
                <h3 className="mb-[8px] text-[13px] font-bold text-[#0d3168]">Basado en buenas prÃ¡cticas del sector dental</h3>
                <p className="text-[12px] font-medium leading-[1.7] text-[#55718f]">
                  Los principios de esta landing se basan en estÃ¡ndares de atenciÃ³n al paciente en odontologÃ­a: respuesta
                  rÃ¡pida a urgencias, confirmaciÃ³n de citas para reducir inasistencias y trazabilidad del dato clÃ­nico
                  conforme a la Ley 1581 de protecciÃ³n de datos personales. Upway publicarÃ¡ resultados con datos reales de
                  sus clientes cuando los tenga.
                </p>
                <div className="mt-[16px] rounded-[14px] border border-[#dce9f4] bg-white p-[16px]">
                  <b className="text-[12px] text-[#0d3168]">Hasta dÃ³nde llega nuestra responsabilidad.</b>{' '}
                  <span className="text-[12px] font-medium leading-[1.7] text-[#55718f]">
                    Upway entrega el dato conforme y auditable â€”quÃ© dijo el paciente, cuÃ¡ndo lo dijo y quÃ© se acordÃ³â€”.
                    El diagnÃ³stico, el tratamiento y la calificaciÃ³n clÃ­nica final siguen en tu equipo y en tu historia
                    clÃ­nica digital.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-[30px] md:py-[45px]">
          <div className="rounded-[28px] bg-[linear-gradient(115deg,#103d79,#0b858d)] p-[30px] text-white md:p-[46px]">
            <small className="mb-[10px] block text-[13px] font-semibold text-[#50e1d5]">Sophie en tu consulta dental</small>
            <h2 className="font-display max-w-[680px] text-[26px] font-extrabold leading-[1.2] md:text-[32px]">
              Â¿QuÃ© podrÃ­a hacer Sophie dentro de <em className="not-italic text-[#50e1d5]">tu operaciÃ³n odontolÃ³gica?</em>
            </h2>
            <p className="mt-[14px] max-w-[620px] text-[13px] font-medium leading-[1.7] text-white/85">
              CuÃ©ntanos tu consulta y te mostramos el flujo concreto: quÃ© responde Sophie, quÃ© agenda, cuÃ¡ndo escala a tu
              odontÃ³logo y quÃ© queda registrado.
            </p>
            <div className="mt-[24px] flex flex-col gap-3 sm:flex-row">
              <Link
                href="/odontologia/precios"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-[23px] py-[14px] text-[13px] font-bold text-[#0c3775] transition hover:-translate-y-0.5"
              >
                Ver planes y precios
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#contacto"
                className="inline-flex items-center justify-center rounded-full border border-white/50 px-[23px] py-[14px] text-[13px] font-bold text-white transition hover:bg-white/10"
              >
                Hablar con Upway
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
