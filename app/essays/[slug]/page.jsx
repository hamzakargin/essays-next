import Link from 'next/link';
import { notFound } from 'next/navigation';
import { essays } from '../../../lib/essays';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: essays.find((essay) => essay.slug === slug)?.title };
}

export default async function Essay({ params }) {
  const { slug } = await params;
  const index = essays.findIndex((essay) => essay.slug === slug);
  if (index === -1) notFound();
  const essay = essays[index];
  const next = essays[(index + 1) % essays.length];

  return (
    <main>
      <Link href="/">All essays</Link>
      <h1 id="essay">{essay.title}</h1>
      <p className="lede">{essay.lede}</p>
      {essay.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{section.text}</p>
        </section>
      ))}
      <aside>
        Next: <Link href={`/essays/${next.slug}`}>{next.title}</Link>
      </aside>
    </main>
  );
}
