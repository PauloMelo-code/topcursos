import type { Metadata } from 'next';
import CoursePage from '@/components/CoursePage';
import { comboMaquinas } from '@/lib/courses';

export const metadata: Metadata = {
  title: comboMaquinas.meta.title,
  description: comboMaquinas.meta.description,
  alternates: { canonical: '/combo-maquinas' },
  openGraph: {
    title: comboMaquinas.meta.title,
    description: comboMaquinas.meta.description,
    url: '/combo-maquinas',
    siteName: 'Instituto Top',
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: comboMaquinas.hero.image!.src }],
  },
};

export default function Page() {
  return <CoursePage course={comboMaquinas} />;
}
