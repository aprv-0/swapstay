import {
  LayoutGrid,
  Building2,
  House,
  Landmark,
  UsersRound,
  MapPin,
  ChevronDown,
  RotateCcw,
} from 'lucide-react'

function CategorySearch({
  activeCategory,
  setActiveCategory,
  location,
  setLocation,
  sharing,
  setSharing,
  gender,
  setGender,
  maxRent,
  setMaxRent,
  onClearFilters,
  hasActiveFilters,
}) {
  const categories = [
    { name: 'All Listings', icon: LayoutGrid },
    { name: 'PGs', icon: Building2 },
    { name: 'Flats', icon: House },
    { name: 'Bungalows', icon: Landmark },
    { name: 'Roommate Needed', icon: UsersRound },
  ]

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 mt-10">
      <search>
        <div className="flex flex-col gap-5 border-b border-gray-200 pb-6">
          {/* Category Tabs */}
          <div className="flex items-center gap-7 overflow-x-auto pb-1">
            {categories.map((category) => {
              const Icon = category.icon
              const isActive = activeCategory === category.name

              return (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => setActiveCategory(category.name)}
                  aria-pressed={isActive}
                  className={`flex flex-col items-center gap-2 min-w-max pb-3 border-b-2 transition ${
                    isActive
                      ? 'border-green-700 text-gray-900'
                      : 'border-transparent text-gray-400 hover:text-gray-700'
                  }`}
                >
                  <Icon size={22} strokeWidth={1.6} />
                  <span className="text-sm font-medium">{category.name}</span>
                </button>
              )
            })}
          </div>

          {/* Search & Dropdown Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
            <div className="lg:col-span-4 flex items-center gap-3 border border-gray-300 rounded-full px-5 py-3 bg-white focus-within:border-green-700 focus-within:ring-2 focus-within:ring-green-100">
              <MapPin size={18} className="text-gray-400 shrink-0" />
              <label htmlFor="area-search" className="visually-hidden">
                Search city, area or locality
              </label>
              <input
                id="area-search"
                type="search"
                placeholder="Search area (e.g. Andheri, Powai, Vile Parle)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                className="outline-none w-full text-sm bg-transparent"
              />
            </div>

            <div className="lg:col-span-3 relative">
              <label htmlFor="sharing-filter" className="visually-hidden">
                Accommodation type
              </label>
              <select
                id="sharing-filter"
                value={sharing}
                onChange={(e) => setSharing(e.target.value)}
                className="appearance-none border border-gray-300 rounded-full px-5 py-3 pr-10 text-sm bg-white outline-none cursor-pointer w-full focus:border-green-700"
              >
                <option value="All">All Sharing Types</option>
                <option value="Single Sharing">Single Sharing</option>
                <option value="Double Sharing">Double Sharing</option>
                <option value="Triple Sharing">Triple Sharing</option>
                <option value="Private Room">Private Room</option>
                <option value="Entire Property">Entire Property</option>
                <option value="Flatmate / Shared">Flatmate / Shared</option>
              </select>
              <ChevronDown
                size={16}
                className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500"
              />
            </div>

            <div className="lg:col-span-2 relative">
              <label htmlFor="gender-filter" className="visually-hidden">
                Gender preference
              </label>
              <select
                id="gender-filter"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="appearance-none border border-gray-300 rounded-full px-5 py-3 pr-10 text-sm bg-white outline-none cursor-pointer w-full focus:border-green-700"
              >
                <option value="All">Any Gender</option>
                <option value="Boys">Boys Only</option>
                <option value="Girls">Girls Only</option>
                <option value="Any">Co-ed / Any</option>
              </select>
              <ChevronDown
                size={16}
                className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500"
              />
            </div>

            <div className="lg:col-span-2 relative">
              <label htmlFor="rent-filter" className="visually-hidden">
                Maximum monthly rent
              </label>
              <select
                id="rent-filter"
                value={maxRent}
                onChange={(e) => setMaxRent(e.target.value)}
                className="appearance-none border border-gray-300 rounded-full px-5 py-3 pr-10 text-sm bg-white outline-none cursor-pointer w-full focus:border-green-700"
              >
                <option value="">Any Budget</option>
                <option value="8000">Up to ₹8,000</option>
                <option value="12000">Up to ₹12,000</option>
                <option value="16000">Up to ₹16,000</option>
                <option value="25000">Up to ₹25,000</option>
              </select>
              <ChevronDown
                size={16}
                className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500"
              />
            </div>

            <div className="lg:col-span-1 flex justify-end">
              <button
                type="button"
                onClick={onClearFilters}
                disabled={!hasActiveFilters}
                title="Reset all filters"
                className="inline-flex items-center justify-center gap-1.5 border border-gray-300 rounded-full px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed w-full lg:w-auto transition"
              >
                <RotateCcw size={15} />
                <span className="lg:hidden">Reset</span>
              </button>
            </div>
          </div>
        </div>
      </search>
    </section>
  )
}

export default CategorySearch
