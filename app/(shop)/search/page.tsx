

import { Suspense } from 'react'
import SearchPageContent from '@/components/shop/searchPageContent'

import './Search.scss'



export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="search-page">
          <div className="loading-spinner">
            <p>Chargement des résultats...</p>
          </div>
        </div>
      }
    >
      <SearchPageContent />
    </Suspense>
  )
}