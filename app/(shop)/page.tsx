import Caroussel from "@/components/caroussel/carousel";
import TopSeller from "@/components/product/topSeller";
import RecentlyViewed from "@/components/product/recentlyViewed";
import TopNew from "@/components/product/topNew";
import { Suspense } from "react";
import './Home.scss'
function HomePage() {
  return (
    <div className="home-page">
      <Suspense fallback={<div className="loading-placeholder">Loading...</div>}>
         <Caroussel />
      </Suspense>
      <Suspense fallback={<div className="loading-placeholder">Loading...</div>}>
        <TopSeller />
      </Suspense>
      
        <TopNew />
      
      <Suspense fallback={<div className="loading-placeholder">Loading...</div>}>
        <RecentlyViewed />
      </Suspense>
      
      
    </div>
  );
}

export default HomePage;