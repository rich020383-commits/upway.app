import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Planes y precios Upway - Salud | Upway',
  description:
    'Planes de voz IA para salud con minutos incluidos, números dedicados y minuto adicional. Precios transparentes en COP con IVA incluido, más identidad conforme y clon de voz.',
};

export default function PreciosSaludPage() {
  redirect('/precios');
}
