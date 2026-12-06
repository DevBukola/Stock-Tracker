import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import dayjs from 'dayjs'
import { Plus, Search, Info } from 'lucide-react'
import { formatCurrency } from '../../utilis/FetchCurrency'
import { useStockStore } from './stockStore'
import { stockStatus, LOW_STOCK_LEVEL } from './utilis'

const PAGE_SIZE = 8
const card = 'rounded-2xl border border-[#E8EAE0] bg-white'

// the badge doubles as the row action, like in the design
const statusBadge = {
  ok: { label: 'In stock · Edit', cls: 'bg-[#E1F0E5] text-[#1F7A4D]', clickable: true },
  low: { label: 'Low stock · Add stock', cls: 'bg-[#FBEBCB] text-[#B7791F]', clickable: true },
  out: { label: 'Out of stock · Add stock', cls: 'bg-[#F9DEDC] text-[#B3261E]', clickable: true },
  expired: { label: 'Expired · Not for sale', cls: 'bg-[#F9DEDC] text-[#B3261E]', clickable: false },
}

function StatusBadge({ product }) {
  const s = statusBadge[stockStatus(product)]
  const base = `inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs ${s.cls}`
  return s.clickable ? (
    <button type="button" className={`${base} hover:opacity-80`}>
      {s.label}
    </button>
  ) : (
    <span className={base}>{s.label}</span>
  )
}

const fmtDate = (d) => (d ? dayjs(d).format('DD MMM YYYY') : '—')

export default function StockPage() {
  const items = useStockStore((s) => s.items)

  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [page, setPage] = useState(1)

  const counts = useMemo(
    () => ({
      all: items.length,
      low: items.filter((p) => stockStatus(p) === 'low').length,
      out: items.filter((p) => stockStatus(p) === 'out').length,
    }),
    [items]
  )

  const filtered = useMemo(
    () =>
      items.filter((p) => {
        const matchesSearch = p.name.toLowerCase().includes(query.toLowerCase())
        const matchesFilter = filter === 'all' || stockStatus(p) === filter
        return matchesSearch && matchesFilter
      }),
    [items, query, filter]
  )

  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const hasNext = page * PAGE_SIZE < filtered.length

  const changeFilter = (key) => {
    setFilter(key)
    setPage(1)
  }
  const changeQuery = (value) => {
    setQuery(value)
    setPage(1)
  }

  const filters = [
    { key: 'all', label: `All items · ${counts.all}` },
    { key: 'low', label: `Low stock · ${counts.low}` },
    { key: 'out', label: `Out of stock · ${counts.out}` },
  ]

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl text-gray-900 md:text-3xl">Stock</h1>
          <p className="mt-1 text-sm text-gray-500">
            Know what&rsquo;s on your shelves, at a glance.
          </p>
        </div>
        <Link
          to="/inventory/new"
          className="flex shrink-0 items-center gap-2 rounded-xl bg-[#1F7A4D] px-5 py-3 text-sm font-medium text-white hover:bg-[#1B6B44]"
        >
          <Plus size={18} /> Add item
        </Link>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={query}
          onChange={(e) => changeQuery(e.target.value)}
          placeholder="Search items by name"
          className="w-full rounded-xl border border-[#E8EAE0] bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-[#1F7A4D]"
        />
      </div>

      {/* Filter chips */}
      <div className="mt-4 flex gap-2 overflow-x-auto">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => changeFilter(f.key)}
            className={`shrink-0 rounded-lg border px-4 py-2 text-xs ${
              filter === f.key
                ? 'border-[#BFDCC8] bg-[#E1F0E5] text-[#1F7A4D]'
                : 'border-[#E8EAE0] bg-white text-gray-600'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Low stock banner */}
      {counts.low > 0 && (
        <div className="mt-4 flex gap-3 rounded-xl bg-[#FBEBCB] px-4 py-3 text-[#8A5A12]">
          <Info size={16} className="mt-0.5 shrink-0" />
          <div className="text-sm">
            <div>{counts.low} items are running low</div>
            <div className="text-xs opacity-80">
              Low stock means {LOW_STOCK_LEVEL} units or fewer. Change this in{' '}
              <Link to="/settings" className="underline">Settings</Link>.
            </div>
          </div>
        </div>
      )}

      {/* Items card */}
      <section className={`${card} mt-4 p-5`}>
        <h2 className="text-lg text-gray-900">Your items</h2>

        {/* Desktop table */}
        <div className="mt-4 hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-[#F5F4EF] text-xs text-gray-600">
                <th className="rounded-l-lg px-4 py-3 font-medium">Item</th>
                <th className="px-4 py-3 font-medium">Selling price</th>
                <th className="px-4 py-3 font-medium">Available</th>
                <th className="px-4 py-3 font-medium">Expiry date</th>
                <th className="rounded-r-lg px-4 py-3 font-medium">Status / action</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map((p) => (
                <tr key={p.id} className="border-b border-[#EEF0E8] last:border-0">
                  <td className="px-4 py-4 font-medium text-gray-900">{p.name}</td>
                  <td className="px-4 py-4 text-gray-600 tabular-nums">{formatCurrency(p.price)}</td>
                  <td className="px-4 py-4 text-gray-600 tabular-nums">{p.qty} {p.unit}</td>
                  <td className="px-4 py-4 text-gray-600">{fmtDate(p.expiryDate)}</td>
                  <td className="px-4 py-4"><StatusBadge product={p} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="mt-4 space-y-3 md:hidden">
          {pageItems.map((p) => (
            <div key={p.id} className="rounded-xl border border-[#EEF0E8] p-4">
              <div className="font-medium text-gray-900">{p.name}</div>
              <div className="mt-2 flex justify-between text-sm text-gray-600">
                <span className="tabular-nums">{p.qty} {p.unit}</span>
                <span className="tabular-nums">{formatCurrency(p.price)}</span>
              </div>
              {p.expiryDate && (
                <div className="mt-1 text-xs text-gray-500">Expires {fmtDate(p.expiryDate)}</div>
              )}
              <div className="mt-3"><StatusBadge product={p} /></div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-10 text-center text-sm text-gray-500">
            No items match your search.
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
          <span>Showing {pageItems.length} of {filtered.length} items</span>
          <div className="flex gap-4">
            {page > 1 && (
              <button onClick={() => setPage(page - 1)} className="text-[#1F7A4D]">
                ← Previous page
              </button>
            )}
            {hasNext && (
              <button onClick={() => setPage(page + 1)} className="text-[#1F7A4D]">
                Next page →
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}