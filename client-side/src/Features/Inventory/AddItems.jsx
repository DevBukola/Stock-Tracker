import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertCircle, CalendarDays, ChevronDown } from 'lucide-react'
import { useStockStore } from './stockStore'
import { LOW_STOCK_LEVEL } from './utilis'

const CATEGORIES = ['Beverages', 'Groceries', 'Dairy', 'Toiletries', 'Snacks', 'Cooking oil', 'Other']
const UNITS = [
  { value: 'packs', label: 'Pack' },
  { value: 'tins', label: 'Tin' },
  { value: 'bottles', label: 'Bottle' },
  { value: 'sachets', label: 'Sachet' },
  { value: 'cartons', label: 'Carton' },
  { value: 'pieces', label: 'Piece' },
]

const card = 'rounded-2xl border border-[#E8EAE0] bg-white p-5'
const label = 'mb-1.5 block text-xs font-medium text-gray-900'
const input =
  'w-full rounded-xl border border-[#E8EAE0] bg-white px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-[#1F7A4D]'
const hint = 'mt-1.5 text-xs text-gray-500'
const error = 'mt-1.5 text-xs text-[#B3261E]'

export default function AddItemPage() {
  const navigate = useNavigate()
  const addItem = useStockStore((s) => s.addItem)

  const [form, setForm] = useState({
    name: '',
    category: '',
    unit: 'packs',
    costPrice: '',
    price: '',
    qty: '0',
    expiryDate: '',
  })
  const [errors, setErrors] = useState({})

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Enter the item name'
    if (form.costPrice === '' || Number(form.costPrice) < 0) e.costPrice = 'Enter the cost price'
    if (form.price === '' || Number(form.price) <= 0) e.price = 'Enter the selling price'
    if (form.qty === '' || Number(form.qty) < 0) e.qty = 'Enter the opening quantity'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) return

    addItem({
      name: form.name.trim(),
      category: form.category || null,
      unit: form.unit,
      costPrice: Number(form.costPrice),
      price: Number(form.price),
      qty: Number(form.qty),
      expiryDate: form.expiryDate || null,
    })
    navigate('/stock')
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="text-[11px] uppercase tracking-wide text-[#1F7A4D]">
        Stock · Add a new item
      </div>
      <h1 className="mt-3 text-2xl text-gray-900 md:text-3xl">Add Item</h1>
      <p className="mt-1 text-sm text-gray-500">Add something new to your shelves.</p>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-5 lg:grid-cols-3">
        {/* Left: form */}
        <div className="space-y-5 lg:col-span-2">
          <section className={card}>
            <h2 className="mb-4 text-lg text-gray-900">Item details</h2>

            <div className="space-y-4">
              <div>
                <label className={label}>Item name *</label>
                <input
                  autoFocus
                  value={form.name}
                  onChange={set('name')}
                  placeholder="Enter item name"
                  className={input}
                />
                {errors.name ? (
                  <p className={error}>{errors.name}</p>
                ) : (
                  <p className={hint}>Use a name you and your staff can find easily.</p>
                )}
              </div>

              <div>
                <label className={label}>Category</label>
                <div className="relative">
                  <select
                    value={form.category}
                    onChange={set('category')}
                    className={`${input} appearance-none pr-10 ${form.category ? '' : 'text-gray-400'}`}
                  >
                    <option value="">Choose category</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
                </div>
              </div>

              <div>
                <label className={label}>Unit *</label>
                <div className="relative">
                  <select value={form.unit} onChange={set('unit')} className={`${input} appearance-none pr-10`}>
                    {UNITS.map((u) => (
                      <option key={u.value} value={u.value}>{u.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
                </div>
              </div>
            </div>
          </section>

          <section className={card}>
            <h2 className="mb-4 text-lg text-gray-900">Price &amp; opening stock</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={label}>Cost price (₦) *</label>
                <input
                  type="number"
                  inputMode="numeric"
                  min="0"
                  value={form.costPrice}
                  onChange={set('costPrice')}
                  placeholder="Enter cost per pack"
                  className={input}
                />
                {errors.costPrice && <p className={error}>{errors.costPrice}</p>}
              </div>

              <div>
                <label className={label}>Selling price (₦) *</label>
                <input
                  type="number"
                  inputMode="numeric"
                  min="0"
                  value={form.price}
                  onChange={set('price')}
                  placeholder="Enter selling price"
                  className={input}
                />
                {errors.price && <p className={error}>{errors.price}</p>}
              </div>

              <div>
                <label className={label}>Opening quantity *</label>
                <input
                  type="number"
                  inputMode="numeric"
                  min="0"
                  value={form.qty}
                  onChange={set('qty')}
                  className={input}
                />
                {errors.qty && <p className={error}>{errors.qty}</p>}
              </div>

              <div>
                <label className={label}>Expiry date</label>
                <div className="relative">
                  <input
                    type="date"
                    value={form.expiryDate}
                    onChange={set('expiryDate')}
                    className={input}
                  />
                  <CalendarDays size={16} className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 text-gray-500" />
                </div>
              </div>
            </div>

            <p className={hint}>Leave expiry blank for items without an expiry date.</p>
          </section>

          {/* Actions */}
          <div className="flex gap-3">
            <Link
              to="/stock"
              className="rounded-xl border border-[#E8EAE0] bg-white px-6 py-3 text-center text-sm text-gray-900 hover:bg-gray-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-[#1F7A4D] py-3 text-sm font-medium text-white hover:bg-[#1B6B44]"
            >
              Save Item
            </button>
          </div>
        </div>

        {/* Right: tips */}
        <aside className="space-y-4">
          <div className="rounded-2xl bg-[#E8F2E8] p-5">
            <h3 className="text-base text-gray-900">Start with one item</h3>
            <p className="mt-3 text-sm text-gray-700">
              Add your item, set a price, and enter how many units you have.
            </p>
            <p className="mt-3 text-xs text-gray-500">
              Example: 1 pack of Golden Penny Spaghetti, not the carton price.
            </p>
          </div>

          <div className="flex gap-3 rounded-2xl bg-[#FBEBCB] p-4 text-[#8A5A12]">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <div className="text-xs leading-relaxed">
              <div className="font-medium">Low stock reminder</div>
              <p className="mt-1">
                We&rsquo;ll alert you when stock reaches {LOW_STOCK_LEVEL} units or fewer. Your
                threshold is configurable in{' '}
                <Link to="/settings" className="underline">Settings</Link>.
              </p>
            </div>
          </div>
        </aside>
      </form>
    </div>
  )
}