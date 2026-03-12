import Footer from "@/components/layout/footer";
import { getCategories } from "@/services/categories.service";
import type { Category } from "@/modals/Category";
export const metadata = {
  title: "checkout Layout",
  description: "Layout for the checkout section of the app",
};

async function CheckoutLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {

  const categories: Category[] = await getCategories();
  return (
    <div>

      
      {children}
      <Footer categories={categories}/>

    </div>
  );
}

export default CheckoutLayout;