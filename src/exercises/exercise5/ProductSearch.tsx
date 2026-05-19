import { useCallback, useEffect, useMemo, useState } from 'react'
import { CATEGORIES, PRODUCTS, type Product } from './data/products'
import './product-search.css'

const PAGE_SIZE = 6

type LoadState = 'idle' | 'loading' | 'ready' | 'error'
type SortKey = 'relevance' | 'price-asc' | 'price-desc' | 'name-asc'

function fetchProducts(opts: { signal?: AbortSignal } = {}) {
  const params = new URLSearchParams(window.location.search)
  const simulateError = params.get('simulateError') === '1'

  return new Promise<Product[]>((resolve, reject) => {
    const t = window.setTimeout(() => {
      if (simulateError) {
        reject(new Error('Failed to load products'))
        return
      }
      resolve(PRODUCTS)
    }, 150)

    opts.signal?.addEventListener('abort', () => {
      window.clearTimeout(t)
      reject(new DOMException('Aborted', 'AbortError'))
    })
  })
}

export default function ProductSearch() {
  const [loadState, setLoadState] = useState<LoadState>('idle')
  const [loadError, setLoadError] = useState<string | null>(null)
  const [items, setItems] = useState<Product[]>([])

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [priceMin, setPriceMin] = useState('')
  const [priceMax, setPriceMax] = useState('')
  const [sort, setSort] = useState<SortKey>('relevance')
  const [page, setPage] = useState(1)

  useEffect(() => {
    const ac = new AbortController()
    setLoadState('loading')
    setLoadError(null)
    fetchProducts({ signal: ac.signal })
      .then((data) => {
        setItems(data)
        setLoadState('ready')
      })
      .catch((e: unknown) => {
        if (e instanceof DOMException && e.name === 'AbortError') return
        setLoadState('error')
        setLoadError(e instanceof Error ? e.message : 'Something went wrong')
      })
    return () => ac.abort()
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const min = priceMin === '' ? null : Number(priceMin)
    const max = priceMax === '' ? null : Number(priceMax)

    const list = items.filter((p) => {
      if (q && !p.name.toLowerCase().includes(q)) return false
      if (category !== 'All' && p.category !== category) return false
      if (min !== null && !Number.isNaN(min) && p.price < min) return false
      if (max !== null && !Number.isNaN(max) && p.price > max) return false
      return true
    })

    const sorted = [...list]
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    else if (sort === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name))
    else if (q) {
      sorted.sort((a, b) => {
        const ai = a.name.toLowerCase().indexOf(q)
        const bi = b.name.toLowerCase().indexOf(q)
        if (ai === bi) return a.name.localeCompare(b.name)
        if (ai === -1) return 1
        if (bi === -1) return -1
        return ai - bi
      })
    }

    return sorted
  }, [items, query, category, priceMin, priceMax, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageSlice = useMemo(() => {
    const p = Math.min(Math.max(1, page), totalPages)
    const start = (p - 1) * PAGE_SIZE
    return filtered.slice(start, start + PAGE_SIZE)
  }, [filtered, page, totalPages])

  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [page, totalPages])

  const goPrev = useCallback(() => {
    setPage((p) => Math.max(1, p - 1))
  }, [])
  const goNext = useCallback(() => {
    setPage((p) => Math.min(totalPages, p + 1))
  }, [totalPages])

  const clearFilters = useCallback(() => {
    setQuery('')
    setCategory('All')
    setPriceMin('')
    setPriceMax('')
    setSort('relevance')
    setPage(1)
  }, [])

  if (loadState === 'loading' || loadState === 'idle') {
    return (
      <div className="exercise-5-root">
        <main className="layout">
          <p data-testid="loading-state">Loading products…</p>
        </main>
      </div>
    )
  }

  if (loadState === 'error') {
    return (
      <div className="exercise-5-root">
        <main className="layout">
          <div data-testid="error-state" className="banner error" role="alert">
            <h1>Could not load products</h1>
            <p data-testid="error-message">{loadError}</p>
            <button type="button" data-testid="retry-button" onClick={() => window.location.reload()}>
              Retry
            </button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="exercise-5-root">
      <main className="layout">
        <header className="header">
          <h1>Product search</h1>
          <div className="controls">
            <label className="field">
              <span>Search</span>
              <input
                data-testid="search-input"
                type="search"
                placeholder="Search by name"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setPage(1)
                }}
              />
            </label>
            <label className="field">
              <span>Category</span>
              <select
                data-testid="category-filter"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value)
                  setPage(1)
                }}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <div className="field-row">
              <label className="field">
                <span>Min price</span>
                <input
                  data-testid="price-min"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0"
                  value={priceMin}
                  onChange={(e) => {
                    setPriceMin(e.target.value)
                    setPage(1)
                  }}
                />
              </label>
              <label className="field">
                <span>Max price</span>
                <input
                  data-testid="price-max"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Any"
                  value={priceMax}
                  onChange={(e) => {
                    setPriceMax(e.target.value)
                    setPage(1)
                  }}
                />
              </label>
            </div>
            <label className="field">
              <span>Sort</span>
              <select
                data-testid="sort-select"
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as SortKey)
                  setPage(1)
                }}
              >
                <option value="relevance">Relevance</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="name-asc">Name: A–Z</option>
              </select>
            </label>
            <div className="actions">
              <button type="button" data-testid="clear-filters" onClick={clearFilters}>
                Clear all filters
              </button>
            </div>
          </div>
        </header>

        <p data-testid="result-count" className="meta">
          {filtered.length} result{filtered.length === 1 ? '' : 's'}
          {filtered.length > 0 ? ` · Page ${safePage} of ${totalPages}` : ''}
        </p>

        {filtered.length === 0 ? (
          <div data-testid="empty-results" className="empty">
            <p>No products match your filters.</p>
          </div>
        ) : (
          <ul className="grid" data-testid="product-list">
            {pageSlice.map((p) => (
              <li key={p.id} data-testid="product-card" className="card">
                <h2>{p.name}</h2>
                <p className="muted">{p.category}</p>
                <p data-testid="product-price">${p.price.toFixed(2)}</p>
              </li>
            ))}
          </ul>
        )}

        {filtered.length > 0 && (
          <nav className="pagination" aria-label="Pagination">
            <button type="button" data-testid="pagination-prev" onClick={goPrev} disabled={safePage <= 1}>
              Previous
            </button>
            <span data-testid="pagination-status">
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              data-testid="pagination-next"
              onClick={goNext}
              disabled={safePage >= totalPages}
            >
              Next
            </button>
          </nav>
        )}
      </main>
    </div>
  )
}
