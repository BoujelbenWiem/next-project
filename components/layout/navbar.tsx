import './Navbar.scss';
import Link from 'next/link';
import type { Category } from '@/modals/Category';
import './Navbar.scss';

export default async function Navbar({categories}: { categories: Category[] }) {
  return (
    <nav>
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        
        {categories.map((category) => (
          <li key={category.id}>
            <Link href={`/shop/${category.id}`}>
              {category.name}
            </Link>
          </li>

        ))}

        

      </ul>
    </nav>
  );
};

