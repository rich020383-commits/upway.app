import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { ALL_HEALTH_PLANS, formatCOP } from '@/lib/health/plans-enterprise';
import {
  withIVA,
  IDENTITY_MODULE_COP,
  IDENTITY_MODULE_LABEL,
  IDENTITY_MODULE_DESCRIPTION,
} from '@/lib/health/plans';
import { LEGAL_ENTITY } from '@/lib/legal';
import {
  VOICE_CLONE_MODULE_COP,
  VOICE_CLONE_MODULE_LABEL,
  VOICE_CLONE_MODULE_DESCRIPTION,
} from '@/lib/pricing/rules';

type Plan = (typeof ALL_HEALTH_PLANS)[number];
const cop = (n: number) => `$${n.toLocaleString('es-CO')}`;

function PlanCard({ plan, featured = false }: { plan: Plan; featured?: boolean }) {
  const isCustom = plan.monthlyCOP === 0;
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
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#1b5ed6] px-4 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-lg">
          Más popular
        </div>
      )}
      <h3 className="font-display text-[20px] font-extrabold tracking-[-0.5px]">{plan.name}</h3>
      <p className={`mt-1 text-[12px] leading-[1.6] ${featured ? 'text-white/80' : 'text-[#55718f]'}`}>{plan.tagline}</p>
      <div className="mt-[18px] flex items-baseline gap-2">
        {isCustom ? (
          <span className="font-display text-[26px] font-extrabold tracking-[-1px]">A cotizar</span>
        ) : (
          <>
            <span className="font-display text-[30px] font-extrabold tracking-[-1px]">{cop(withIVA(plan.monthlyCOP))}</span>
            <span className={`text-[12px] font-semibold ${featured ? 'text-white/70' : 'text-[#7b93ab]'}`}>/mes</span>
          </>
        )}
      </div>
      {!isCustom && (
        <p className={`mt-1 text-[11px] ${featured ? 'text-white/60' : 'text-[#7b93ab]'}`}>
          IVA 19% incluido · base sin IVA {cop(plan.monthlyCOP)}
        </p>
      )}
      {plan.setupCOP > 0 && (
        <p className={`mt-1 text-[11px] font-semibold ${featured ? 'text-[#9cc6ff]' : 'text-[#1b5ed6]'}`}>
          Implementación única: {cop(withIVA(plan.setupCOP))}
        </p>
      )}
      <ul className={`mt-[18px] flex-1 space-y-2 border-t pt-[16px] text-[12px] leading-[1.55] ${featured ? 'border-white/20' : 'border-[#e8f0f8]'}`}>
        <li className="flex gap-2">
          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1b5ed6]" />
          {plan.includedMinutes.toLocaleString('es-CO')} minutos de voz incluidos
        </li>
        <li className="flex gap-2">
          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1b5ed6]" />
          {plan.includedNumbers} número{plan.includedNumbers > 1 ? 's' : ''} telefónico{plan.includedNumbers > 1 ? 's' : ''}
        </li>
        <li className="flex gap-2">
          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1b5ed6]" />
          Hasta {plan.concurrentCalls} llamadas simultáneas
        </li>
        {plan.overageCOP > 0 && (
          <li className="flex gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1b5ed6]" />
            Minuto adicional: {cop(withIVA(plan.overageCOP))} (IVA incluido)
          </li>
        )}
        {plan.features.map((f) => (
          <li key={f} className="flex gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1b5ed6]" />
            {f}
          </li>
        ))}
      </ul>
      <p className={`mt-[14px] text-[11px] italic ${featured ? 'text-white/70' : 'text-[#7b93ab]'}`}>{plan.bestFor}</p>
      <Link
        href="/login?segment=health"
        className={`mt-[20px] inline-flex items-center justify-center gap-2 rounded-full px-[20px] py-[13px] text-[13px] font-bold transition ${featured ? 'bg-white text-[#0c3775] hover:-translate-y-0.5' : 'bg-[#0c3775] text-white hover:bg-[#092a5c]'}`}
      >
        {isCustom ? 'Cotizar con ventas' : 'Activar este plan'} <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

export const metadata = {
  title: 'Planes y precios Upway - Salud | Upway',
  description:
    'Planes de voz IA para salud con minutos incluidos, números dedicados y minuto adicional. Precios transparentes en COP con IVA incluido, más identidad conforme y clon de voz.',
};

export default function PreciosPage() {
  const planes = ALL_HEALTH_PLANS.filter((p) => p.monthlyCOP > 0);
  const destacado = planes.find((p) => p.id === 'clinica-pro-1800') ?? planes[0];
  return (
    <div className="min-h-screen bg-[#f4f7fa]">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 py-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-black text-[#0d3168] tracking-tight">Upway</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link href="/precios" className="hover:text-[#0d3168] transition">Health</Link>
            <Link href="/precios/inmobiliarias" className="hover:text-[#0d3168] transition">Inmobiliaria</Link>
            <Link href="/precios/center" className="hover:text-[#0d3168] transition">Center</Link>
          </nav>
        </div>
      </header>

      <main className="relative overflow-hidden">
        <section className="bg-gradient-to-br from-[#0f172a] to-[#132642] py-20 px-4 text-center">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-black text-white sm:text-5xl tracking-tight mb-4">Planes de voz IA para salud</h1>
            <p className="text-slate-300 text-lg mb-8 max-w-xl mx-auto">
              Atiende 24/7, confirma el dato conforme (Res. 866/2021) y deja evidencia auditable. Planes con minutos incluidos, números dedicados y minuto adicional único. Todo con IVA incluido.
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-black text-center text-[#0d3168] mb-12">Planes</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {planes.map((plan) => (
                <PlanCard key={plan.id} plan={plan} featured={plan.id === destacado?.id} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-black text-center text-[#0d3168] mb-12">Módulos adicionales</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[24px] border border-emerald-200 bg-emerald-50/70 p-6 md:flex md:items-center md:gap-6">
                <div className="flex-1">
                  <h3 className="text-lg font-black text-emerald-900">{IDENTITY_MODULE_LABEL}</h3>
                  <p className="mt-1 text-sm text-emerald-700">{IDENTITY_MODULE_DESCRIPTION}</p>
                  <p className="mt-2 text-xs text-slate-500">Disponible sobre cualquier plan Health. Se activa con DPA firmado.</p>
                </div>
                <div className="mt-4 text-center md:mt-0">
                  <p className="text-2xl font-black text-emerald-700">{formatCOP(withIVA(IDENTITY_MODULE_COP))}</p>
                  <p className="text-xs text-emerald-600">por sede/mes · IVA 19% incluido</p>
                </div>
              </div>
              <div className="rounded-[24px] border border-sky-200 bg-sky-50/70 p-6 md:flex md:items-center md:gap-6">
                <div className="flex-1">
                  <h3 className="text-lg font-black text-sky-900">{VOICE_CLONE_MODULE_LABEL}</h3>
                  <p className="mt-1 text-sm text-sky-700">{VOICE_CLONE_MODULE_DESCRIPTION}</p>
                  <p className="mt-2 text-xs text-slate-500">Disponible sobre cualquier plan. La voz la autoriza su titular.</p>
                </div>
                <div className="mt-4 text-center md:mt-0">
                  <p className="text-2xl font-black text-sky-700">{formatCOP(withIVA(VOICE_CLONE_MODULE_COP))}</p>
                  <p className="text-xs text-sky-600">por sede/mes · IVA 19% incluido</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-[#0f172a] to-[#132642] py-16 px-4">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h2 className="text-3xl font-black text-white">Listo para dejar de perder llamadas?</h2>
            <p className="mt-3 text-slate-300">Empieza con un piloto medido. Sin contratos largos; con DPA cuando se activa identidad conforme.</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/login?segment=health" className="w-full rounded-full bg-white px-8 py-4 text-sm font-bold text-[#0f172a] transition-all hover:-translate-y-0.5 hover:shadow-xl sm:w-auto">Comenzar ahora</Link>
              <a href="mailto:contacto@upway.business?subject=Quiero%20cotizar%20Upway" className="w-full rounded-full border border-white/30 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-white/10 sm:w-auto">Hablar con ventas</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-8 text-center text-xs text-slate-400 bg-white">
        {LEGAL_ENTITY} · Marca Upway — Bogotá, Colombia
      </footer>
    </div>
  );
}
