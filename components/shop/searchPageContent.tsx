'use client'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductList from '@/components/product/productList'
import Pagination from '@/components/shop/pagination'
import type { Product } from '@/modals/Product'
import { getProducts } from '@/services/products.service'
function SearchPageContent() {

  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const page = Number(searchParams.get('page')) || 1
  const limit = 8

  const [products, setProducts] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState('')
  const [sortOrder, setSortOrder] = useState('')

  
  useEffect(() => {
    if (!query) {
      setProducts([])
      setTotal(0)
      setLoading(false)
      return
    }

    const fetchResults = async () => {
      setLoading(true)
      try {
        const result = await getProducts({
          q: query,
          _page: page,
          _limit: limit,
          ...(sortBy && sortOrder ? { _sort: sortBy, _order: sortOrder } : {})
        })
        
        setProducts(result.data)
        setTotal(result.total)
      } catch (error) {
        console.error('Error searching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchResults()
  }, [query, page, sortBy, sortOrder]) 


  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    if (!value) {
      setSortBy('')
      setSortOrder('')
      const params = new URLSearchParams(searchParams.toString())
      params.delete('sort')
      params.delete('order')
      params.set('page', '1')
      window.history.pushState(null, '', `/search?${params.toString()}`)
    } else {
      const [newSortBy, newSortOrder] = value.split('-') as [typeof sortBy, typeof sortOrder]
      setSortBy(newSortBy)
      setSortOrder(newSortOrder)
      const params = new URLSearchParams(searchParams.toString())
      params.set('sort', newSortBy)
      params.set('order', newSortOrder)
      params.set('page', '1')
      window.history.pushState(null, '', `/search?${params.toString()}`)
    }
  }


  const totalPages = Math.ceil(total / limit)
      

  return (
    <div className="search-page">
      {loading && (
        <div className="loading-spinner">
          <p>Loading...</p>
        </div>
      )}

      <div className="search-results">
        {query && (
          <div className="search-header">
            <h1>Results for {query}</h1>
            <p className="results-count">{total} product(s) found</p>
            
            
            <div className="sort-options">
              <label>Sort by:</label>
              <select onChange={handleSortChange} value={sortBy && sortOrder ? `${sortBy}-${sortOrder}` : ''}>
                <option value="">Sort by price</option>
                <option value="price-asc">Low to High</option>
                <option value="price-desc">High to Low</option>
                
              </select>
            </div>
          </div>
        )}

        

        
        {!query && !loading && (
          <div className="no-query">
            <p>Enter a keyword to search for products</p>
          </div>
        )}

       
        {query && !loading && products.length === 0 && (
          <div className="no-results">
            <p>No products found for {query}</p>
          </div>
        )}

        
        {!loading && products.length > 0 && (
          <>
            <ProductList products={products} />
            
            
            <Pagination 
              currentPage={page}
              totalPages={totalPages}
            />
          </>
        )}
      </div>
    </div>
  )
}

export default SearchPageContent