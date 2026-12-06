import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { formatCurrency } from '../../utilis/FetchCurrency'
import { useStockStore } from '../Inventory/stockStore'
import { stockStatus, LOW_STOCK_LEVEL } from '../Inventory/utilis'
import { reportRanges, topProducts } from './MockData'

const card = 'rounded-2xl border border-[#E8EAE0] bg-white p-5'
const CHART_HEIGHT = 180 // px height of the tallest possible bar

const ranges = [
  { key: 'week', label: 'Last 7 days' },
  { key: 'month', label: 'This month' },
  { key: 'custom', label: 'Custom dates' }, // TODO: date picker
]

const short = (n) => `${(n / 1000).toFixed(1)}k`

export default function ReportsPage() {
  const [range, setRange] = useState('week')
  const items = useStockStore((s) => s.items)

  // custom dates isn't built yet, so it shows the weekly data for now
  const data = reportRanges[range] ?? reportRanges.week
  const grossProfit = data.totalSales - data.costOfGoods

  const chartMax = useMemo(() => {
    const max = Math.max(...data.daily.map((d) => d.total))
    return Math.ceil((max * 1.1) / 10000) * 10000
  }, [data])

  // restock list comes from the same data and rule as the Stock page
  const restock = useMemo(
    () =>
      items
        .filter((p) => ['low', 'out'].includes(stockStatus(p)))
        .sort((a, b) => a.qty - b.qty),
    [items]
  )

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <h1 className="text-2xl text-gray-900 md:text-3xl">Reports</h1>
      <p className="mt-1 text-sm text-gray-500">A clearer picture of your shop's progress.</p>

      {/* Range chips */}
      <div className="mt-5 flex gap-2 overflow-x-auto">
        {ranges.map((r) => (
          <button
            key={r.key}
            onClick={() => setRange(r.key)}
            className={`shrink-0 rounded-lg border px-4 py-2 text-xs ${
              range === r.key
                ? 'border-[#BFDCC8] bg-[#E1F0E5] text-[#1F7A4D]'
                : 'border-[#E8EAE0] bg-white text-gray-600'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <p className="mt-4 text-xs text-gray-500">{data.label} · Nigerian naira (₦)</p>

      {/* Stat cards */}
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#1B4D36] p-5 text-white">
          <div className="text-xs text-white/80">Total sales</div>
          <div className="mt-2 text-3xl font-semibold tabular-nums">{formatCurrency(data.totalSales)}</div>
          <div className="mt-3 text-xs text-white/70">{data.salesCount} sales · includes credit</div>
        </div>

        <div className={card}>
          <div className="text-xs text-gray-500">Cost of goods sold</div>
          <div className="mt-2 text-3xl font-semibold tabular-nums text-gray-900">
            {formatCurrency(data.costOfGoods)}
          </div>
          <div className="mt-3 text-xs text-gray-500">Cost recorded at time of sale</div>
        </div>

        <div className={card}>
          <div className="text-xs text-gray-500">Gross profit</div>
          <div className="mt-2 text-3xl font-semibold tabular-nums text-gray-900">
            {formatCurrency(grossProfit)}
          </div>
          <div className="mt-3 text-xs text-gray-500">Before shop expenses</div>
        </div>
      </div>

      {/* Daily sales chart */}
      <section className={`${card} mt-5`}>
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg text-gray-900">Daily sales</h2>
            <div className="mt-3 text-xs text-gray-500">{formatCurrency(chartMax)}</div>
          </div>
          <span className="rounded-full bg-[#E1F0E5] px-3 py-1 text-xs text-[#1F7A4D]">Total sales</span>
        </div>

        <div className="mt-2 flex items-end justify-between gap-2 border-b border-[#EEF0E8] sm:gap-4">
          {data.daily.map((d, i) => {
            const isLast = i === data.daily.length - 1
            const height = Math.max(4, Math.round((d.total / chartMax) * CHART_HEIGHT))
            return (
              <div key={d.day} className="flex flex-1 flex-col items-center justify-end">
                <span className="mb-1 text-[10px] text-gray-500 tabular-nums sm:text-xs">
                  {short(d.total)}
                </span>
                <div
                  className={`w-full rounded-t-md ${isLast ? 'bg-[#1F7A4D]' : 'bg-[#BDD1BF]'}`}
                  style={{ height }}
                  title={`${d.day}: ${formatCurrency(d.total)}`}
                />
              </div>
            )
          })}
        </div>

        <div className="mt-2 flex justify-between gap-2 sm:gap-4">
          {data.daily.map((d) => (
            <span key={d.day} className="flex-1 text-center text-[10px] text-gray-500 sm:text-xs">
              {d.day}
            </span>
          ))}
        </div>

        <p className="mt-4 text-xs text-gray-500">
          Includes cash, transfers and amounts owed. Not the same as cash collected.
        </p>
      </section>

      {/* Bottom row */}
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {/* Top products */}
        <section className={`${card} lg:col-span-2`}>
          <h2 className="text-lg text-gray-900">Top products</h2>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead>
                <tr className="bg-[#F5F4EF] text-xs text-gray-600">
                  <th className="rounded-l-lg px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Sales</th>
                  <th className="rounded-r-lg px-4 py-3 font-medium">Units sold</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((p) => (
                  <tr key={p.id} className="border-b border-[#EEF0E8] last:border-0">
                    <td className="px-4 py-4 font-medium text-gray-900">{p.name}</td>
                    <td className="px-4 py-4 tabular-nums text-gray-600">{formatCurrency(p.sales)}</td>
                    <td className="px-4 py-4 text-gray-600">{p.units}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Time to restock */}
        <section className={card}>
          <h2 className="text-lg text-gray-900">Time to restock</h2>

          <span className="mt-3 inline-block rounded-full bg-[#FBEBCB] px-3 py-1 text-xs text-[#B7791F]">
            {restock.length} items at {LOW_STOCK_LEVEL} or fewer
          </span>

          <ul className="mt-4 space-y-3 text-sm text-gray-600">
            {restock.slice(0, 3).map((p) => (
              <li key={p.id} className="flex justify-between gap-3">
                <span>{p.name.split(' · ')[0]}</span>
                <span className="shrink-0 text-gray-900">{p.qty} left</span>
              </li>
            ))}
          </ul>

          {restock.length === 0 && (
            <p className="mt-4 text-sm text-gray-500">Nothing is running low right now.</p>
          )}

          <Link to="/inventory" className="mt-4 inline-block text-sm text-[#1F7A4D]">
            Review low-stock items →
          </Link>
          <p className="mt-3 text-xs text-gray-500">Restock before the next busy day.</p>
        </section>
      </div>
    </div>
  )
}