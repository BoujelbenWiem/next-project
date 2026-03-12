import type { Category } from "@/modals/Category";

export default function CategoryHeader({ category }: { category: Category }) {
    return (
        <header className="category-header">
            <h1>{category.name}</h1>
        </header>
    );
}