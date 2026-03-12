import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found - MyApp',
  description: 'The requested page could not be found.',
};

export default function NotFound() {
  return (
    <div className="error-page">
      <h1>404 - Page Not Found</h1>
      <p>Sorry, we could not find the page you are looking for.</p>
      <Link href="/">Return Home</Link>
    </div>
  );
}
