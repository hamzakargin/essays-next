import Link from 'next/link';
import { essays, topics } from '../lib/essays';

export default async function Home({ searchParams }) {
  const { topic } = await searchParams;
  const shown = topics.includes(topic) ? essays.filter((essay) => essay.topic === topic) : essays;

  return (
    <main className="index">
      <h1>Essays</h1>
      <p className="topics">
        <Link href="/" aria-current={shown === essays}>
          everything
        </Link>
        {topics.map((name) => (
          <Link key={name} href={{ query: { topic: name } }} aria-current={topic === name}>
            {name}
          </Link>
        ))}
      </p>
      <ol>
        {shown.map((essay) => (
          <li key={essay.slug}>
            <Link href={`/essays/${essay.slug}`}>{essay.title}</Link>
            <span>{essay.year}</span>
          </li>
        ))}
      </ol>
    </main>
  );
}
