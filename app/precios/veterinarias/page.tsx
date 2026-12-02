import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Precios Veterinarias — Planes de voz IA para clínicas veterinarias | Upway',
  description:
    'Planes de voz IA para veterinarias en Colombia: minutos incluidos, números dedicados, agenda de citas y trazabilidad. Precios en COP con IVA incluido.',
  alternates: { canonical: '/precios/veterinarias' },
};

const cop = (n: number) => `$${n.toLocaleString('es-CO')}`;
const withIVA = (n: number) => Math.round(n * 1.19);

type Plan = {
  id: string;
  name: string;
  tagline: string;
  monthlyCOP: number;
  setupCOP: number;
  includedMinutes: number;
  includedNumbers: number;
  concurrentCalls: number;
  overageCOP: number;
  features: string[];
  bestFor: string;
};

const PLANES: Plan[] = [
  {
    id: 'clinica-vet',
    name: 'Clínica Vet',
    tagline: '1 sede, práctica independiente',
    monthlyCOP: 429000,
    setupCOP: 390000,
    includedMinutes: 600,
    includedNumbers: 1,
    concurrentCalls: 2,
    overageCOP: 690,
    features: [
      '1 número telefónico dedicado',
      '600 min/mes de atención 24/7',
      'Toma y confirmación de datos del tutor (catálogo cerrado)',
      'Registro auditable: grabación 90 días + log de evidencia',
      'Minuto adicional $690 COP (sin cortes)',
    ],
    bestFor: 'Una clínica veterinaria, práctica independiente.',
  },
  {
    id: 'clinica-vet-pro',
    name: 'Clínica Vet Pro',
    tagline: '1-2 sedes, especialidades',
    monthlyCOP: 1199000,
    setupCOP: 690000,
    includedMinutes: 1800,
    includedNumbers: 2,
    concurrentCalls: 5,
    overageCOP: 690,
    features: [
      '2 números telefónicos dedicados',
      '1.800 min/mes de atención 24/7',
      'Conmutador + toma y confirmación del dato conforme',
      'Grabación 1 año + log auditable',
      'Minuto adicional $690 COP',
    ],
    bestFor: 'Clínicas veterinarias con varios veterinarios.',
  },
  {
    id: 'red-vet-plus',
    name: 'Red Vet Plus',
    tagline: 'Redes de 3-5 sedes',
    monthlyCOP: 4890000,
    setupCOP: 1290000,
    includedMinutes: 8000,
    includedNumbers: 4,
    concurrentCalls: 20,
    overageCOP: 690,
    features: [
      '4 números telefónicos dedicados',
      '8.000 min/mes + minuto adicional $690 COP',
      'Hasta 20 simultáneas (capacidad ampliada)',
      'Export del dato conforme: API, webhook o CSV',
      'SLA + auditoría de llamadas',
    ],
    bestFor: 'Redes veterinarias de 3 a 5 sedes.',
  },
  {
    id: 'red-vet-enterprise',
    name: 'Red Vet Enterprise',
    tagline: 'Grandes cadenas / Hospitales',
    monthlyCOP: 14490000,
    setupCOP: 2400000,
    includedMinutes: 25000,
    includedNumbers: 8,
    concurrentCalls: 60,
    overageCOP: 690,
    features: [
      '8 números telefónicos dedicados',
      '25.000 min/mes + minuto adicional $690 COP',
      'Hasta 60 simultáneas (capacidad ampliada)',
      'Soporte dedicado + SLA',
      'Export del dato conforme (API/webhook/CSV)',
    ],
    bestFor: 'Grandes cadenas veterinarias o hospitales.',
  },
];

function PlanCard({ plan, featured = false }: { plan: Plan; featured?: boolean }) {
  return (
    <div
      id={plan.id}
      className={`relative flex flex-col rounded-[24px] border p-[26px] transition hover:-translate-y-1 ${
        featured
          ? 'border-transparent bg-[linear-gradient(135deg,#0c3775,#1b5ed6)] text-white shadow-[0_20px_50px_rgba(12,55,117,0.35)]'
          : 'border-[#e0edf6] bg-white text-[#0d3168] shadow-[0_8px_25px_#153f6810]'
      }`}
    >
      {featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#0ba9a9] px-4 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-lg">
          Más popular
        </div>
      )}
      <h3 className="font-display text-[20px] font-extrabold tracking-[-0.5px]">{plan.name}</h3>
      <p className={`mt-1 text-[12px] leading-[1.6] ${featured ? 'text-white/80' : 'text-[#55718f]'}`}>{plan.tagline}</p>
      <div className="mt-[18px] flex items-baseline gap-2">
        <span className="font-display text-[30px] font-extrabold tracking-[-1px]">{cop(withIVA(plan.monthlyCOP))}</span>
        <span className={`text-[12px] font-semibold ${featured ? 'text-white/70' : 'text-[#7b93ab]'}`}>/mes</span>
      </div>
      <p className={`mt-1 text-[11px] ${featured ? 'text-white/60' : 'text-[#7b93ab]'}`}>
        IVA 19% incluido · base sin IVA {cop(plan.monthlyCOP)}
      </p>
      {plan.setupCOP > 0 && (
        <p className={`mt-1 text-[11px] font-semibold ${featured ? 'text-[#9cc6ff]' : 'text-[#1b5ed6]'}`}>
          Implementación única: {cop(withIVA(plan.setupCOP))}
        </p>
      )}
      <ul className={`mt-[18px] flex-1 space-y-2 border-t pt-[16px] text-[12px] leading-[1.55] ${featured ? 'border-white/20' : 'border-[#e8f0f8]'}`}>
        <li className="flex gap-2">
          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0ba9a9]" />
          {plan.includedMinutes.toLocaleString('es-CO')} minutos de voz incluidos
        </li>
        <li className="flex gap-2">
          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0ba9a9]" />
          {plan.includedNumbers} número{plan.includedNumbers > 1 ? 's' : ''} telefónico{plan.includedNumbers > 1 ? 's' : ''}
        </li>
        <li className="flex gap-2">
          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0ba9a9]" />
          Hasta {plan.concurrentCalls} llamadas simultáneas
        </li>
        <li className="flex gap-2">
          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0ba9a9]" />
          Minuto adicional: {cop(withIVA(plan.overageCOP))} (IVA incluido)
        </li>
        {plan.features.map((f) => (
          <li key={f} className="flex gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0ba9a9]" />
            {f}
          </li>
        ))}
      </ul>
      <p className={`mt-[14px] text-[11px] italic ${featured ? 'text-white/70' : 'text-[#7b93ab]'}`}>{plan.bestFor}</p>
      <Link
        href="/login?segment=veterinarias"
        className={`mt-[20px] inline-flex items-center justify-center gap-2 rounded-full px-[20px] py-[13px] text-[13px] font-bold transition ${featured ? 'bg-white text-[#0c3775] hover:-translate-y-0.5' : 'bg-[#0c3775] text-white hover:bg-[#092a5c]'}`}
      >
        Activar este plan <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

export default function PreciosVeterinariasPage() {
  const destacado = PLANES.find((p) => p.id === 'estandar') ?? PLANES[0];
  return (
    <main className="min-h-screen bg-white text-[#0d3168]">
      <header className="sticky top-0 z-50 border-b border-[#edf3f8] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1180px] items-center justify-between px-5 md:px-[5%]">
          <Link href="/" className="flex items-center gap-3" aria-label="Volver al inicio">
            <span className="text-xl font-black tracking-tight text-[#0d3168]">Upway</span>
            <span className="hidden text-[13px] font-bold tracking-[-0.4px] text-[#0ba9a9] sm:inline">Veterinarias · Precios</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/precios"
              className="hidden rounded-full border border-[#dce9f4] bg-white px-4 py-2 text-[12px] font-bold text-[#0d3168] transition hover:border-[#9fc6ee] sm:inline-flex"
            >
              Todas las verticales
            </Link>
            <Link
              href="/login?segment=veterinarias"
              className="inline-flex items-center gap-2 rounded-full bg-[#0c3775] px-[18px] py-[10px] text-[12px] font-bold text-white shadow-md transition hover:bg-[#092a5c] md:px-[23px] md:text-[13px]"
            >
              Activar mi operación
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1180px] px-5 md:px-[5%]">
        <section className="bg-[radial-gradient(circle_at_80%_20%,_#e8fbfa,_transparent_45%)] pb-[20px] pt-[45px] md:pt-[70px]">
          <div className="mb-[17px] inline-flex items-center gap-2 rounded-full border border-[#bfe9e6] bg-[#effbfa] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0d8a88]">
            Upway Veterinarias · Precios en COP con IVA incluido
          </div>
          <h1 className="font-display max-w-[820px] text-[35px] font-extrabold leading-[1.06] tracking-[-2px] md:text-[52px] md:tracking-[-2.6px]">
            Planes de voz IA para veterinarias.{' '}
            <em className="not-italic text-[#11b4b0]">Clínicas, urgencias y cuidado de mascotas.</em>
          </h1>
          <p className="mt-[18px] max-w-[720px] text-[15px] leading-[1.65] text-[#49698f]">
            Cada plan incluye minutos de voz con el agente, números telefónicos dedicados, agenda de citas veterinarias y
            trazabilidad del dato conforme a la Ley 1581. Implementación única solo al activar; sin permanencia.
          </p>
        </section>

        <section className="py-[30px] md:py-[45px]">
          <div className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
            {PLANES.map((plan, i) => (
              <PlanCard key={plan.id} plan={plan} featured={plan.id === destacado.id && plan.monthlyCOP > 0 && i === 1} />
            ))}
          </div>
        </section>

        <section className="py-[30px] md:py-[45px]">
          <div className="rounded-[24px] border border-[#e0edf6] bg-[#f7fbff] p-[26px] md:p-[36px]">
            <div className="flex items-start gap-4">
              <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[#e7fbfa] text-[#079fa0]">
                <Check className="h-4 w-4" />
              </span>
              <div>
                <h3 className="mb-[8px] text-[13px] font-bold text-[#0d3168]">Sobre los precios</h3>
                <p className="text-[12px] font-medium leading-[1.7] text-[#55718f]">
                  Los valores se expresan en pesos colombianos (COP) con IVA del 19% incluido. Los minutos de voz se
                  consumen sobre la infraestructura de telefonía (Telnyx); el minuto adicional se cobra solo si se
                  supera el plan contratado. La implementación única cubre la conexión de tu número y la configuración
                  de tu catálogo de servicios veterinarios.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}