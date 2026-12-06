import { Link } from 'react-router-dom'
import { Plus, TrendingUp, Sun } from 'lucide-react'
import { formatCurrency } from '../../utilis/FetchCurrency'
import { dashboardData as d } from './MockData'

const card = 'rounded-2xl border border-[#E8EAE0] bg-white p-5'

const badge = {
  paid: 'bg-[#E1F0E5] text-[#1F7A4D]',
  split: 'bg-[#FBEBCB] text-[#B7791F]',
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function DashboardPage() {
  const today = new Date().toLocaleDateString('en-GB', {  month: 'long', day: 'numeric', year: 'numeric' })

  return (
    <div className="mx-auto max-w-6xl">
      {/* Greeting */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl text-gray-900 md:text-3xl">
            {getGreeting()}, {d.userName}
            <Sun size={24} className="text-amber-500" />
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Here's how your shop is doing today, {today}.
          </p>
        </div>
        <Link
          to="/sales/new"
          className="hidden shrink-0 items-center gap-2 rounded-xl bg-[#1F7A4D] px-5 py-3 text-sm font-medium text-white hover:bg-[#1B6B44] md:flex"
        >
          <Plus size={18} /> Record Sale
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#1B4D36] p-5 text-white">
          <div className="text-xs text-white/80">Today&rsquo;s sales</div>
          <div className="mt-2 text-3xl font-semibold">{formatCurrency(d.todaySales)}</div>
          <div className="mt-3 text-xs text-white/70">{d.salesCount} sales recorded today</div>
        </div>

        <div className={card}>
          <div className="text-xs text-gray-500">Items tracked</div>
          <div className="mt-2 text-3xl font-semibold text-gray-900">{d.itemsTracked}</div>
          <div className="mt-3 text-xs text-gray-500">{d.lowStockCount} running low</div>
        </div>

        <div className={card}>
          <div className="text-xs text-gray-500">Customers owe</div>
          <div className="mt-2 text-3xl font-semibold text-gray-900">{formatCurrency(d.customersOwe)}</div>
          <div className="mt-3 text-xs text-gray-500">{d.customersOweCount} customers</div>
        </div>
      </div>

      {/* Main grid */}
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-5 lg:col-span-2">
          <section className={card}>
            <h2 className="text-lg text-gray-900">A good day for business</h2>
            <div className="mt-3 flex items-center gap-2 text-sm text-[#1F7A4D]">
              <TrendingUp size={16} />
              {formatCurrency(d.vsYesterday)} more than yesterday
            </div>

            <dl className="mt-4 space-y-3 text-sm text-gray-600">
              <div className="flex justify-between">
                <dt>Cash collected</dt>
                <dd className="text-gray-900">{formatCurrency(d.cashCollected)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Bank transfers</dt>
                <dd className="text-gray-900">{formatCurrency(d.bankTransfers)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>New credit today</dt>
                <dd className="text-gray-900">{formatCurrency(d.newCredit)}</dd>
              </div>
            </dl>

            <p className="mt-4 text-xs text-gray-500">
              Sales include paid amounts and customer credit.
            </p>
          </section>

          <section className={card}>
            <h2 className="text-lg text-gray-900">Recent sales</h2>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead>
                  <tr className="bg-[#F5F4EF] text-xs text-gray-600">
                    <th className="rounded-l-lg px-4 py-3 font-medium">Sale / customer</th>
                    <th className="px-4 py-3 font-medium">Total</th>
                    <th className="px-4 py-3 font-medium">Payment</th>
                    <th className="rounded-r-lg px-4 py-3 font-medium">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {d.recentSales.map((s) => (
                    <tr key={s.id} className="border-b border-[#EEF0E8] last:border-0">
                      <td className="px-4 py-4 font-medium text-gray-900">
                        {s.id} · {s.customer}
                      </td>
                      <td className="px-4 py-4 text-gray-600">{formatCurrency(s.total)}</td>
                      <td className="px-4 py-4">
                        <span className={`rounded-full px-3 py-1 text-xs ${badge[s.type]}`}>
                          {s.payment}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-gray-600">{s.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Link to="/sales" className="mt-4 inline-block text-sm text-[#1F7A4D]">
              View all sales →
            </Link>
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          <section className={card}>
            <h2 className="text-lg text-gray-900">Needs your attention</h2>

            <div className="mt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">Low stock</span>
                <span className="rounded-full bg-[#FBEBCB] px-3 py-1 text-xs text-[#B7791F]">
                  {d.lowStockCount} items
                </span>
              </div>
              <ul className="mt-3 space-y-1 text-sm text-gray-500">
                {d.lowStock.map((item) => (
                  <li key={item.name}>
                    {item.name}: {item.left} packs left
                  </li>
                ))}
              </ul>
              <Link to="/inventory" className="mt-3 inline-block text-sm text-[#1F7A4D]">
                Check stock →
              </Link>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">Expiring soon</span>
                <span className="rounded-full bg-[#FBEBCB] px-3 py-1 text-xs text-[#B7791F]">
                  {d.expiringCount} items
                </span>
              </div>
              <p className="mt-3 text-sm text-gray-500">
                Sell these first. Expiry dates from today through {d.expiringUntil}.
              </p>
              <Link to="/inventory" className="mt-3 inline-block text-sm text-[#1F7A4D]">
                View expiring items →
              </Link>
            </div>
          </section>

          <section className="rounded-2xl bg-[#E8F2E8] p-5">
            <h2 className="text-lg text-gray-900">Credit to follow up</h2>
            <div className="mt-3 text-3xl font-semibold text-gray-900">
              {formatCurrency(d.creditToFollowUp)}
            </div>
            <p className="mt-3 text-sm text-gray-500">
              Overdue across {d.overdueCustomers.length} customers.
            </p>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              {d.overdueCustomers.map((c) => (
                <li key={c.name} className="flex justify-between">
                  <span>{c.label}</span>
                  <span className="text-gray-900">{formatCurrency(c.amount)}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/credit"
              className="mt-4 block rounded-xl border border-[#D9DED0] bg-white py-3 text-center text-sm text-gray-900 hover:bg-gray-50"
            >
              Open Credit Book
            </Link>
          </section>
        </div>
      </div>
    </div>
  )
}