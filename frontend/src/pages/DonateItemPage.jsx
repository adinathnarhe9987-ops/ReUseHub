import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CheckCircle2,
  ImagePlus,
  Leaf,
  MapPin,
  Sparkles,
  Upload,
  X,
} from 'lucide-react'
import { useApp } from '../context/useApp'
import { CATEGORIES, CONDITIONS } from '../data/mockData'

const SAMPLE_IMAGES = [
  { label: 'Chair', path: '/images/chair.svg' },
  { label: 'Lamp', path: '/images/lamp.svg' },
  { label: 'Books', path: '/images/books.svg' },
  { label: 'Plant', path: '/images/planter.svg' },
]

export default function DonateItemPage() {
  const navigate = useNavigate()
  const { addDonation, user } = useApp()

  const [title, setTitle] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0].name)
  const [condition, setCondition] = useState(CONDITIONS[0])
  const [location, setLocation] = useState(user.neighborhood || '')
  const [description, setDescription] = useState('')
  const [imagePreview, setImagePreview] = useState('')
  const [error, setError] = useState('')

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setImagePreview(url)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !description.trim() || !location.trim()) {
      setError('Please fill in the item title, description, and location.')
      return
    }
    setError('')
    addDonation({
      title,
      category,
      condition,
      location,
      description,
      image: imagePreview || '/images/planter.svg',
    })
    navigate('/marketplace')
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-100 px-3 py-1 text-xs font-semibold text-forest-900">
          <Leaf className="h-3.5 w-3.5" />
          <span>Share with Neighbors</span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold text-forest-950">
          Donate an Item
        </h1>
        <p className="mt-1.5 text-sm text-bark-600">
          List an item you no longer need. Once submitted, it appears
          immediately in the Marketplace and your Dashboard.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-cream-200 bg-white p-6 shadow-sm sm:p-8 space-y-6"
      >
        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
            {error}
          </div>
        )}

        {/* Product Title & Category */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="item-title"
              className="block text-sm font-semibold text-bark-900"
            >
              Product Title *
            </label>
            <input
              id="item-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Solid Oak Study Desk"
              className="mt-2 w-full rounded-xl border border-cream-200 bg-cream-50/50 px-4 py-2.5 text-sm text-bark-900 placeholder:text-bark-400 focus:border-forest-700 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="item-category"
              className="block text-sm font-semibold text-bark-900"
            >
              Category *
            </label>
            <select
              id="item-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-2 w-full rounded-xl border border-cream-200 bg-cream-50/50 px-4 py-2.5 text-sm text-bark-900 focus:border-forest-700 focus:bg-white focus:outline-none cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Condition */}
        <div>
          <span className="block text-sm font-semibold text-bark-900">
            Condition *
          </span>
          <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {CONDITIONS.map((cond) => {
              const selected = condition === cond
              return (
                <button
                  key={cond}
                  type="button"
                  onClick={() => setCondition(cond)}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition cursor-pointer ${
                    selected
                      ? 'border-forest-900 bg-forest-900 text-white shadow-xs'
                      : 'border-cream-200 bg-cream-50/60 text-bark-700 hover:bg-cream-100'
                  }`}
                >
                  {selected && <CheckCircle2 className="h-3.5 w-3.5" />}
                  {cond}
                </button>
              )
            })}
          </div>
        </div>

        {/* Location */}
        <div>
          <label
            htmlFor="item-location"
            className="block text-sm font-semibold text-bark-900"
          >
            Pickup Neighborhood / Location *
          </label>
          <div className="relative mt-2">
            <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-bark-400" />
            <input
              id="item-location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Baner, Pune"
              className="w-full rounded-xl border border-cream-200 bg-cream-50/50 py-2.5 pr-4 pl-10 text-sm text-bark-900 placeholder:text-bark-400 focus:border-forest-700 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="item-description"
            className="block text-sm font-semibold text-bark-900"
          >
            Description *
          </label>
          <textarea
            id="item-description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Share dimensions, any minor wear, and preferred pickup times..."
            className="mt-2 w-full rounded-xl border border-cream-200 bg-cream-50/50 p-4 text-sm text-bark-900 placeholder:text-bark-400 focus:border-forest-700 focus:bg-white focus:outline-none"
          />
        </div>

        {/* Image Upload UI */}
        <div>
          <span className="block text-sm font-semibold text-bark-900">
            Item Photo
          </span>
          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-cream-200 bg-cream-50/60 p-6 text-center transition hover:border-forest-600/50 hover:bg-forest-50/40 cursor-pointer">
              <Upload className="h-7 w-7 text-forest-700" />
              <span className="mt-2 text-sm font-semibold text-bark-900">
                Click to upload an image
              </span>
              <span className="mt-1 text-xs text-bark-600">
                PNG, JPG, or SVG up to 10MB
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {/* Preview / Quick Sample Picker */}
            <div className="flex flex-col justify-between rounded-2xl border border-cream-200 bg-cream-50/40 p-4">
              {imagePreview ? (
                <div className="relative h-36 w-full overflow-hidden rounded-xl bg-white">
                  <img
                    src={imagePreview}
                    alt="Uploaded item preview"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setImagePreview('')}
                    className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-bark-900/75 text-white hover:bg-bark-900 cursor-pointer"
                    aria-label="Remove image"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="flex h-36 flex-col items-center justify-center rounded-xl bg-white text-bark-400">
                  <ImagePlus className="h-7 w-7" />
                  <span className="mt-1.5 text-xs">No photo selected yet</span>
                </div>
              )}

              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-medium text-bark-600 mr-1">
                  Or use sample:
                </span>
                {SAMPLE_IMAGES.map((sample) => (
                  <button
                    key={sample.path}
                    type="button"
                    onClick={() => setImagePreview(sample.path)}
                    className="rounded-lg border border-cream-200 bg-white px-2.5 py-1 text-[11px] font-medium text-bark-700 hover:border-forest-600/40 cursor-pointer"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex flex-col-reverse items-center justify-between gap-4 border-t border-cream-100 pt-6 sm:flex-row">
          <p className="flex items-center gap-1.5 text-xs text-bark-600">
            <Sparkles className="h-4 w-4 text-forest-700" />
            Donations are always free for community members.
          </p>
          <button
            type="submit"
            className="w-full rounded-xl bg-forest-900 px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-800 sm:w-auto cursor-pointer"
          >
            Submit Donation
          </button>
        </div>
      </form>
    </div>
  )
}
