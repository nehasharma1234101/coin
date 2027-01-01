import { BadgeCheck, Clock4, Heart, Lock, MapPin, Plus, Sparkles, Wallet } from 'lucide-react';
import PageScripts from '../components/PageScripts';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col antialiased selection:bg-rose-500/30 selection:text-rose-200">
      <PageScripts />
      {/* Top Navigation */}
  <header className="wf-header sticky top-0 z-30 border-b border-zinc-800/80 bg-[#0b0b10]/90 backdrop-blur-md">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex h-16 items-center justify-between gap-3">
        {/* Brand + Location */}
        <div className="flex items-center gap-3 min-w-0">
          <a href="/" className="flex items-center gap-2 shrink-0">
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

          
        </div>
      </div>
    </div>
  </header>

  {/* Main Content */}
  <main id="top" className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
    
    {/* Breadcrumb & Directory Header */}
    <div className="mb-6">
      <nav aria-label="Breadcrumb" className="wf-muted flex items-center gap-1.5 text-xs text-zinc-400 mb-2 flex-wrap">
        <span>Home</span>
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-800/80 pb-4">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 id="directoryHeading" className="text-2xl sm:text-3xl font-bold tracking-tight">Affordable Russian escorts in Delhi NCR India</h1>            
          </div>
          <p className="wf-muted mt-1.5 text-sm text-zinc-400 max-w-2xl">
            Check out our collection of more than 50 economical Russian call girls in Delhi. With rates starting from as low as ₹5000 you can easily meet your dream companion in New Delhi through us! You won't find a more cheaper option in the capital where you get a foreign escort with room in this amount.
          </p>
        </div>
        
      </div>
     
    </div>
    
    {/* Card Grid */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">    

      {/* Listing Grid */}
      <section className="lg:col-span-12 mb-4">
        <div id="listingsGrid" className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          
          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <video src="/image/22.mp4" autoPlay muted loop playsInline controls title="Avrora Russian escort video" preload="auto" />

              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-amber-500/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">VIP</span> 
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 1
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Avrora, <span className="font-normal text-zinc-400">26</span>
                  </h3>
                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹7,000</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">          
                Hello, I'm Avrora sour💗If you are here to find a beautiful, young, sexually attractive Russian girl to make your night full of pleasure, then don't take the time to ping.
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Connaught Place
              </p>

              <div className="mt-3 mb-2 flex flex-wrap gap-1.5">                
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">Companion</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>
              
            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <video src="/image/33.mp4" autoPlay muted loop playsInline controls title="Elsie Russian escort video" preload="auto" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-rose-600/90 px-2 py-0.5 text-[10px] font-semibold text-white">New</span>
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 2
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Elsie, <span className="font-normal text-zinc-400">27</span>
                  </h3>                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹6,000</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                Hello ❤️ everyone, My name is Elsie from Russia working in Kalkaji. As an independent escort get 😍satisfaction. If someone meet me  then WhatsApp, Call or Telegram
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Kalkaji
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">Incall</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>
              
            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <img src="/image/Gina.webp" alt="Valina-Milf-Russian-escort-in-Delhi" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge inline-flex items-center gap-1 rounded-md bg-emerald-500/90 px-2 py-0.5 text-[10px] font-semibold text-black"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="badge-check" className="lucide lucide-badge-check w-3 h-3"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path><path d="m9 12 2 2 4-4"></path></svg>Verified</span>
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 1
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Gina, <span className="font-normal text-zinc-400">26</span>
                  </h3>                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹8,000</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                Hi I'm Gina independent Russian escort, 26 Year old residing alone in near Old Delhi metro New Delhi. Looking for someone who brings great banter, keeps up with my energy, and knows how to enjoy the moment.
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Delhi
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">GFE</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>

            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <img src="/image/Jessica.webp" alt="Jessica-Vasant-Vihar-Russian-escort-in-Delhi" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-amber-500/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">VIP</span> 
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 2
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Jessica, <span className="font-normal text-zinc-400">26</span>
                  </h3>                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹10,000</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                Warm welcome all my Visitor, 💕 I'm a 26 year-old fully confident independent girl. My Height 5'7" with soft skin and natural curves. 
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Vasant Vihar
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">High Profile</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>

            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <img src="/image/Lante.webp" alt="Lante-Russian-busty-escorts-girl-in-Delhi-NCR" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-rose-600/90 px-2 py-0.5 text-[10px] font-semibold text-white">New</span>
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 1
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Lante, <span className="font-normal text-zinc-400">28</span>
                  </h3>                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹8,000</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                This blonde Russian girl (Lante) is waiting for you. My slim body is waiting for you—call me now. No advance, Incall and Outcall service available.
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Aerocity
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">Incall/Outcall</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>

            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <img src="/image/Lidiya.webp" alt="Lidiya-hot-and-sexy-Russian-escort-in-Delhi" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge inline-flex items-center gap-1 rounded-md bg-emerald-500/90 px-2 py-0.5 text-[10px] font-semibold text-black"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="badge-check" className="lucide lucide-badge-check w-3 h-3"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path><path d="m9 12 2 2 4-4"></path></svg>Verified</span>
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 2
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Lidiya, <span className="font-normal text-zinc-400">26</span>
                  </h3>                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹8,000</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                Are you searching Full night escort service? no looking other I am Lidiya here. I'm Looking for someone genuine and intriguing who appreciates depth, good chemistry, and an unhurried connection.
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  Delhi 
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">Celebrity</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>

            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <img src="/image/Montserrat.webp" alt="Montserrat-Russian-Celebrity-Escort-in-Karol-Bagh" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-rose-600/90 px-2 py-0.5 text-[10px] font-semibold text-white">New</span>
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 4
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Montserrat, <span className="font-normal text-zinc-400">25</span>
                  </h3>                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹7,500</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                Hello. My name is Montserrat, and I am 25 years old. I am from Russia. I am Looking for someone upbeat and spontaneous who loves good vibes, new adventures, and never taking life too seriously.
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Karol Bagh
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">GFE</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>

            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <img src="/image/Sophia.webp" alt="Sophia-Russian-escort-in-Sarojini-Nagar" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-rose-600/90 px-2 py-0.5 text-[10px] font-semibold text-white">New</span>
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 1
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Sophia, <span className="font-normal text-zinc-400">25</span>
                  </h3>
                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹6,500</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                Hi Russian escort girl Sophia here. I am available for Outstation with Full night enjoy near you location. I can speak English also.
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Sarojini Nagar
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">Incall</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>
              
            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <img src="/image/Valina.webp" alt="Valina-Russian-Air-Hostess-Escorts-girl-in-Delhi" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge inline-flex items-center gap-1 rounded-md bg-emerald-500/90 px-2 py-0.5 text-[10px] font-semibold text-black"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="badge-check" className="lucide lucide-badge-check w-3 h-3"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path><path d="m9 12 2 2 4-4"></path></svg>Verified</span>
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 2
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Valina, <span className="font-normal text-zinc-400">28</span>
                  </h3>                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹8,500</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                Hi it's me, Valina. If you are looking for someone warm, relaxed, and down-to-earth girl, a good laugh and a time of hot service, I'm your best choice! I am young and sexy girl!
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Connaught Place 
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">Incall</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>
              
            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <img src="/image/Zoya.webp" alt="Zoya-Russian-escort-in-delhi" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                                
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 2
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Zoya, <span className="font-normal text-zinc-400">27</span>
                  </h3>
                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹8,000</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                Zoya Russian girl 👧 Newly Arrived Just Landed ✈️ I Am available 24×7. I have hourglass figure. I like Good conversation, stylish nights out, and matching energy.</p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                New Delhi 
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">Spa and Massage</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>
              
            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <img src="/image/Amber.webp" alt="Amber-busty-Russian-Escort-in-Vasant-Kunj" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
               
                
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 1
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Amber, <span className="font-normal text-zinc-400">27</span>
                  </h3>
                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹7,200</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                I'm Amber 27 year old, from Russia. I am open-minded, and energized Russian girl with Incall and Outcall service. Now i am enjoying late night party in Vasant Kunj, Delhi.
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Vasant Kunj
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">Full Night</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>
              
            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <img src="/image/Assol.webp" alt="Assol-Russian-Independent-Escort-in-Karol-Bagh-Delhi" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-amber-500/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">VIP</span>
                
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 2
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Assol, <span className="font-normal text-zinc-400">28</span>
                  </h3>
                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹8,200</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                I am blone Russian girl who loves travel, nature, and making bold memories together. I am just arrived in Karol Bagh, Delhi for 15 days, if you meet call or whatsapp me. 
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Karol Bagh
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">Companion</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>
              
            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <video src="/image/44.mp4" autoPlay muted loop playsInline controls title="Delhi escorts video" preload="auto" />

              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-amber-500/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">VIP</span> 
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 1
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Avrora, <span className="font-normal text-zinc-400">26</span>
                  </h3>
                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹7,000</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">          
                Hello, I'm Avrora tail Russian girl in Connaught Place. If you are here to find a beautiful, young, sexually attractive Russian girl to make your night full of pleasure, then don't take the time to ping.
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Connaught Place
              </p>

              <div className="mt-3 mb-2 flex flex-wrap gap-1.5">                
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">Companion</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>
              
            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <img src="/image/Agatha.webp" alt="Agatha-Russian-Model-escort-in-Dwarka-Delhi" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />

              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-amber-500/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">New</span> 
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 1
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Agatha, <span className="font-normal text-zinc-400">27</span>
                  </h3>
                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹8,000</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">          
                Hi i am Agatha lovely curvey girl ♡ in Dwarka. I have full girlfriend experience Incall, outcall or online service 24/7.
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Dwarka
              </p>

              <div className="mt-3 mb-2 flex flex-wrap gap-1.5">                
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">Independent</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>
              
            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <img src="/image/Anfisa.webp" alt="Anfisa-Model-Russian-escort-in-Delhi" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />

              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-amber-500/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">New</span> 
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 1
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Anfisa, <span className="font-normal text-zinc-400">26</span>
                  </h3>
                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹7,500</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">          
                I am ready to give you an unforgettable experience in Delhi. I'm sexy girl with perfect figure 👅❤️‍🔥😜. I am gonna give you a real girlfriend experience.
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Delhi 
              </p>

              <div className="mt-3 mb-2 flex flex-wrap gap-1.5">                
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">Model</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>
              
            </div>
          </article>

          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <img src="/image/Angela.webp" alt="Angela-Russian-escort-in-Aerocity-Delhi" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />

              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-amber-500/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">New</span> 
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 1
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Angela, <span className="font-normal text-zinc-400">26</span>
                  </h3>
                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹8,200</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">          
                Hi Baby💋🥵 I am beautiful Russian Girl with a Great Body and perfect Looks. If you're feeling stressed and want someone to brighten your day then call or whatsapp me.
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Aerocity
              </p>

              <div className="mt-3 mb-2 flex flex-wrap gap-1.5">                
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">Independent</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>
              
            </div>
          </article>
          
          <article className="wf-surface group rounded-2xl bg-[#12121a] border border-zinc-800/90 overflow-hidden flex flex-col transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40">
            <div className="wf-img-wrap relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer" data-open-id="p4">
              <img src="/image/Jessy.webp" alt="Jessy-busty-Russian-escort-in-Mahipalpur-Delhi-3-280x415" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />

              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"></div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="wf-badge rounded-md bg-amber-500/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">New</span> 
              </div>

              {/* Save Button */}
              <button type="button" data-save-id="p4" aria-label="Save profile" className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-white hover:bg-black/80 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="heart" className="lucide lucide-heart w-4 h-4 text-zinc-200"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
              </button>

              {/* Bottom Media Meta */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  Available Now
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="camera" className="lucide lucide-camera w-3 h-3"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg> 1
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold leading-snug cursor-pointer hover:text-rose-400 transition" data-open-id="p4">
                    Jessy, <span className="font-normal text-zinc-400">27</span>
                  </h3>
                  
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-rose-400">₹8,200</div>
                  <div className="wf-muted text-[10px] text-zinc-500">per hour</div>
                </div>
              </div>

              <p className="wf-muted mt-2.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">          
                Hi I'm available for escort services, both Incall and Outcall. I'm friendly, discreet, respectful, and professional. If you're interested, text a message. Are you Serious call now. ❤️💦
              </p>

              <p className="wf-muted text-xs text-zinc-400 flex items-center gap-1 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-3 h-3 text-rose-400"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                Mahipalpur 
              </p>

              <div className="mt-3 mb-2 flex flex-wrap gap-1.5">                
                <span className="wf-badge rounded-md bg-[#1a1a25] border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300">High Class</span>
              </div>

              <div className="mt-2 pt-4 flex items-center justify-between gap-2 border-t border-zinc-800/70">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"></path>
                  </svg>
                </a>

                <a href="tel:+910000000000"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </a>

                <a href="https://t.me/your_handle" target="_blank" rel="noopener noreferrer"
                   className="wf-btn-primary flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path>
                  </svg>
                </a>
              </div>
              
            </div>
          </article>

        </div>
        
      </section>
    </div>

    {/* Video */}

    <section className="mt-2 pt-8 border-t border-zinc-800/80">

      {/* Featured Intro Block */}
      <div className="relative overflow-hidden rounded-2xl bg-[#12121a] border border-zinc-800/90 p-6 sm:p-8 mb-6">
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-rose-600/10 blur-3xl"></div>
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-rose-400 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Transparent Rates
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-100 leading-snug">
              How we provide you such rates in this competitive market!
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-zinc-400 leading-relaxed">
              We operate as a foreign escort agency in New Delhi, India which specialises in bringing together independent Russian girls who are travelling in India. These tourists or expats join us to earn a quick buck and maintain their lifestyles.
            </p>
          </div>
          
        </div>
      </div>

      {/* 2x2 Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <article className="group rounded-2xl bg-[#12121a] border border-zinc-800/90 p-6 transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/30">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <BadgeCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-semibold text-zinc-100 leading-snug group-hover:text-emerald-400 transition">
                Verified profiles with genuine photos and videos
              </h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                All the profiles here are 100% verified and their details are latest as per
                <span className="inline-flex items-center rounded-md bg-zinc-800/90 border border-zinc-700/80 px-1.5 py-0.5 text-xs font-medium text-zinc-200">01-01-2026</span>.
                Thus, we have not mentioned Verified over the profiles separately. Still if you feel like verifying you can video call any girl from the list and do so.
              </p>
            </div>
          </div>
        </article>

        <article className="group rounded-2xl bg-[#12121a] border border-zinc-800/90 p-6 transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/30">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Wallet className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-semibold text-zinc-100 leading-snug group-hover:text-amber-400 transition">
                No advance or pre-payment needed for bookings!
              </h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                We follow a strict no advance money policy, hence, if you are booking a girl through us you will never have to pre-pay anything. You can enjoy cash on delivery or pay through UPI or bank transfer when you meet the woman of your dreams.
              </p>
            </div>
          </div>
        </article>

        <article className="group rounded-2xl bg-[#12121a] border border-zinc-800/90 p-6 transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/30">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
              <Lock className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-semibold text-zinc-100 leading-snug group-hover:text-sky-400 transition">
                100% Privacy maintained
              </h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                Taking escort service doesn't mean you have to lose your privacy, if you have chosen us. You would be delighted to know that we keep all our customer data confidential and never share it with anyone at any cost.
              </p>
            </div>
          </div>
        </article>

        <article className="group rounded-2xl bg-[#12121a] border border-zinc-800/90 p-6 transition hover:border-zinc-700 hover:shadow-xl hover:shadow-black/30">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400">
              <Clock4 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-semibold text-zinc-100 leading-snug group-hover:text-rose-400 transition">
                24x7 escort service in Delhi NCR for in-call &amp; out-call
              </h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                Through us you can avail escort services of Russian ladies in the capital of India any time and any day of the year. That's because we have so many girls who are working with us. Also whether you have a place or not, our services are available with rooms in most parts of the city.
              </p>
            </div>
          </div>
        </article>
      </div>

    </section>

    {/* Age gate */}

    {/* 18+ Age Verification Gate Modal */}
  <div id="bhfm-age-gate" role="dialog" aria-modal="true" aria-labelledby="bhfm-gate-title">
    <div className="bhfm-card">
      <div className="bhfm-accent"></div>

      {/* Verification View */}
      <div id="bhfm-verify-view" className="bhfm-body">
        <div className="bhfm-badge">18+</div>
        <h2 id="bhfm-gate-title" className="bhfm-title">Age Verification Required</h2>
        <p className="bhfm-desc">
          <strong>Delhi-escorts-russian.co.in</strong> contains adult listings intended strictly for adults aged 18 or older.
        </p>

        <label className="bhfm-confirm-box">
          <input id="bhfm-agree" type="checkbox" />
          <span>I confirm I am at least <strong>18 years old</strong> (or the age of majority in my jurisdiction) and agree to the Terms of Use.</span>
        </label>

        <div id="bhfm-error" className="bhfm-error"></div>

        <label className="bhfm-remember">
          <input id="bhfm-remember" type="checkbox" />
          <span>Remember verification on this device</span>
        </label>

        <div className="bhfm-actions">
          <button type="button" id="bhfm-enter" className="bhfm-btn bhfm-btn-enter">Verify &amp; Enter</button>
          <button type="button" id="bhfm-leave" className="bhfm-btn bhfm-btn-leave">Leave</button>
        </div>
      </div>

      {/* Exit View */}
      <div id="bhfm-exit-view" className="bhfm-body bhfm-hidden">
        <h2 className="bhfm-title">Access Restricted</h2>
        <p className="bhfm-desc">You must be 18 or older to enter <strong>Delhi-escorts-russian.co.in</strong>.</p>
        <div className="bhfm-actions">
          <button type="button" id="bhfm-return" className="bhfm-btn bhfm-btn-leave" style={{ flex: '1' }}>Return</button>
        </div>
      </div>
    </div>
  </div>

  </main>

  {/* Footer */}
  <footer className="wf-header mt-12 border-t border-zinc-800/80 bg-[#0b0b10] py-8">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
      <div className="text-center sm:text-left">
        <span className="font-semibold text-zinc-300">Copyright © 2027 All Rights Reserved.</span> 
      </div>
      <div className="flex items-center gap-4">
        {/* <a href="#" className="info-modal-trigger hover:text-zinc-300 cursor-pointer">Privacy Policy</a>
        <a href="#" className="info-modal-trigger hover:text-zinc-300 cursor-pointer">Terms</a> */}
      </div>
    </div>

    {/* FLOATING ACTIONS */}
    <div className="ml-float">
      <a className="f-alt" href="#top" aria-label="Back to top">Top</a>
    </div>

    {/* COOKIE BAR */}
    <div className="ml-cookie" id="cookieBar">
      <p>We use cookies to improve your browsing experience.</p>
      <button id="cookieAccept" type="button">Accept</button>
    </div>

  </footer>

  {/* Profile Detail Modal */}

  
    </div>
  );
}
