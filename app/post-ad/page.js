import { ArrowLeft, Heart, MapPin, Plus } from 'lucide-react';

export const metadata = {
  title: 'Russian escorts in Delhi - DRE',
};

export default function PostAdPage() {
  return (
    <div className="min-h-screen flex flex-col antialiased selection:bg-rose-500/30 selection:text-rose-200">
      {/* 18+ Age Verification Gate Modal */}
  

  {/* Top Navigation */}
  <header className="wf-header sticky top-0 z-30 border-b border-zinc-800/80 bg-[#0b0b10]/90 backdrop-blur-md">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex h-16 items-center justify-between gap-3">
        {/* Brand + Location */}
        <div className="flex items-center gap-3 min-w-0">
          <a href="#top" className="flex items-center gap-2 shrink-0">
            <span className="font-bold tracking-tight text-base sm:text-lg">Russian escorts<span className="text-rose-400"> Delhi</span></span>
          </a>

          <div className="hidden md:flex items-center border-l border-zinc-800 pl-3">
            <MapPin className="w-4 h-4 text-rose-400 mr-1.5 shrink-0" />
            <select id="citySelect" aria-label="Select City" className="wf-surface bg-[#15151e] border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-200 focus:outline-none focus:border-rose-500 cursor-pointer">
              <option value="New Delhi">New Delhi</option>
            </select>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* <a href="/" className="wf-surface inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#15151e] px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:border-zinc-700 transition cursor-pointer">
            <Heart className="w-3.5 h-3.5 text-rose-400" />
            <span>Saved</span>
            
          </a> */}

          <a href="#" className="wf-btn-primary inline-flex items-center gap-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 px-3 py-1.5 text-xs font-semibold text-white transition cursor-pointer">
            <Plus className="w-3.5 h-3.5" />
            <span>Post Ad</span>
          </a>
        </div>
      </div>
    </div>
  </header>

  {/* Main Content */}
  <main id="top" className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6">

  {/* Post Ad Page View */}
  <section id="postAdPage" className="hidden max-w-6xl mx-auto px-4 py-8 space-y-6">
  {/* Top Bar */}
  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E335A] pb-4">
    <div>
      <button id="backToDirectoryBtn" type="button" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-[#E6CFA8] mb-2 cursor-pointer">
        <ArrowLeft className="w-4 h-4" />
        Back to Directory
      </button>
      <h1 className="text-2xl font-bold tracking-tight">Post New Listing</h1>
      <p className="text-xs text-zinc-400">Create a profile and inspect the live card preview before publishing.</p>
    </div>
  </div>

  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
    {/* Form Column */}
    <form id="postAdPageForm" className="lg:col-span-2 rounded-2xl bg-[#101E3A] border border-[#1E335A] p-6 space-y-5 shadow-xl">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="pageAdName" className="block text-xs font-medium text-zinc-300 mb-1.5">Display Name *</label>
          <input id="pageAdName" type="text" required placeholder="e.g. Meera" className="w-full rounded-xl bg-[#091224] border border-[#1E335A] px-3.5 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-[#108A6E]" />
        </div>
        <div>
          <label htmlFor="pageAdAge" className="block text-xs font-medium text-zinc-300 mb-1.5">Age (18+) *</label>
          <input id="pageAdAge" type="number" min="18" max="60" defaultValue="24" required className="w-full rounded-xl bg-[#091224] border border-[#1E335A] px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-[#108A6E]" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="pageAdCity" className="block text-xs font-medium text-zinc-300 mb-1.5">City *</label>
          <select id="pageAdCity" className="w-full rounded-xl bg-[#091224] border border-[#1E335A] px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-[#108A6E] cursor-pointer">
            <option value="New Delhi">New Delhi</option>
            <option value="Gurugram">Gurugram</option>
            <option value="Noida">Noida</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Bengaluru">Bengaluru</option>
          </select>
        </div>
        <div>
          <label htmlFor="pageAdArea" className="block text-xs font-medium text-zinc-300 mb-1.5">Neighborhood *</label>
          <select id="pageAdArea" className="w-full rounded-xl bg-[#091224] border border-[#1E335A] px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-[#108A6E] cursor-pointer">
            <option value="Aerocity">Aerocity</option>
            <option value="Connaught Place">Connaught Place</option>
            <option value="Greater Kailash">Greater Kailash</option>
            <option value="Hauz Khas">Hauz Khas</option>
            <option value="Vasant Kunj">Vasant Kunj</option>
            <option value="Chanakyapuri">Chanakyapuri</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="pageAdType" className="block text-xs font-medium text-zinc-300 mb-1.5">Listing Type</label>
          <select id="pageAdType" className="w-full rounded-xl bg-[#091224] border border-[#1E335A] px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-[#108A6E] cursor-pointer">
            <option value="Independent">Independent</option>
            <option value="Agency">Agency</option>
          </select>
        </div>
        <div>
          <label htmlFor="pageAdRate" className="block text-xs font-medium text-zinc-300 mb-1.5">Hourly Rate (₹) *</label>
          <input id="pageAdRate" type="number" min="10000" max="150000" step="1000" defaultValue="25000" required className="w-full rounded-xl bg-[#091224] border border-[#1E335A] px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-[#108A6E]" />
        </div>
        <div>
          <label htmlFor="pageAdPhone" className="block text-xs font-medium text-zinc-300 mb-1.5">Contact Phone *</label>
          <input id="pageAdPhone" type="tel" required placeholder="+91 98100 00000" className="w-full rounded-xl bg-[#091224] border border-[#1E335A] px-3.5 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-[#108A6E]" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="pageAdLanguages" className="block text-xs font-medium text-zinc-300 mb-1.5">Languages</label>
          <input id="pageAdLanguages" type="text" defaultValue="English, Hindi" className="w-full rounded-xl bg-[#091224] border border-[#1E335A] px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-[#108A6E]" />
        </div>
        <div>
          <label htmlFor="pageAdPhoto" className="block text-xs font-medium text-zinc-300 mb-1.5">Profile Photo</label>
          <input id="pageAdPhoto" type="file" accept="image/*" className="w-full rounded-xl bg-[#091224] border border-[#1E335A] px-3 py-2 text-[11px] text-zinc-300 file:mr-2 file:rounded-md file:border-0 file:bg-[#108A6E]/25 file:px-2.5 file:py-1 file:text-[11px] file:font-semibold file:text-[#E6CFA8] hover:file:bg-[#108A6E]/40 cursor-pointer" />
        </div>
      </div>

      <div>
        <label htmlFor="pageAdBio" className="block text-xs font-medium text-zinc-300 mb-1.5">Tagline / Bio *</label>
        <textarea id="pageAdBio" rows="4" required placeholder="Short introduction, availability, and preferences..." className="w-full rounded-xl bg-[#091224] border border-[#1E335A] px-3.5 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-[#108A6E]"></textarea>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs border-t border-[#1E335A] pt-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <input id="pageAdIncall" type="checkbox" defaultChecked className="accent-[#108A6E] h-4 w-4 rounded" />
          <span className="text-zinc-300">Incall</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input id="pageAdOutcall" type="checkbox" defaultChecked className="accent-[#108A6E] h-4 w-4 rounded" />
          <span className="text-zinc-300">Outcall</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input id="pageAdOnline" type="checkbox" defaultChecked className="accent-[#108A6E] h-4 w-4 rounded" />
          <span className="text-zinc-300">Available Now</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input id="pageAdVip" type="checkbox" className="accent-[#D9B98A] h-4 w-4 rounded" />
          <span className="text-[#D9B98A] font-medium">VIP Featured</span>
        </label>
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        <button id="cancelPageAdBtn" type="button" className="rounded-xl bg-[#091224] hover:bg-[#16294E] border border-[#2A4575] px-4 py-2.5 text-xs font-medium text-zinc-300 cursor-pointer">
          Cancel
        </button>
        <button type="submit" className="rounded-xl bg-[#108A6E] hover:bg-[#14A382] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer">
          Publish Listing
        </button>
      </div>
    </form>

    {/* Sticky Live Card Preview */}
    <aside className="lg:sticky lg:top-6 space-y-2">
      <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold px-1">Live Card Preview</p>
      <article className="rounded-2xl bg-[#101E3A] border border-[#1E335A] overflow-hidden shadow-xl">
        <div className="relative h-64 bg-[#091224] flex items-center justify-center overflow-hidden">
          <img id="previewImg" src="" alt="Preview" className="hidden w-full h-full object-cover" />
          <span id="previewPlaceholder" className="text-xs text-zinc-500">No photo selected</span>
          <span id="previewVipBadge" className="hidden absolute top-3 left-3 rounded-full bg-[#D9B98A]/90 px-2.5 py-0.5 text-[10px] font-bold text-[#091224]">VIP</span>
        </div>
        <div className="p-4 space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <h2 id="previewTitle" className="text-base font-bold text-zinc-100">Display Name, 24</h2>
            <span id="previewRate" className="text-xs font-semibold text-[#E6CFA8]">₹25,000/hr</span>
          </div>
          <p id="previewMeta" className="text-[11px] text-zinc-400">New Delhi · Aerocity · Independent</p>
          <p id="previewBio" className="text-xs text-zinc-300 line-clamp-3">Your tagline or bio will appear here as you type.</p>
          <div id="previewLangs" className="flex flex-wrap gap-1.5 pt-1"></div>
        </div>
      </article>
    </aside>
  </div>
</section>
          </main>
    </div>
  );
}
