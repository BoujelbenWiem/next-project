import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import type { Category } from "@/modals/Category";
import { getCategories } from "@/services/categories.service";
export const metadata = {
  title: "Shop Layout",
  description: "Layout for the shop section of the app",
};

async function ShopLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const categories: Category[] = await getCategories();

  return (
    <div>
      <Header />
      <Navbar categories={categories} />
      
      {children}
      <Footer categories={categories} />

    </div>
  );
}

export default ShopLayout;