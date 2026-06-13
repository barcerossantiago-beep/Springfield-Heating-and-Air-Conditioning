import { BUSINESS, callHref } from '../lib/constants'

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-ink">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative h-10 w-10 rounded-full bg-gradient-to-br from-cool to-heat-2 grid place-items-center overflow-hidden">
                <span className="absolute inset-0 bg-ink opacity-40" />
                <span className="relative font-display font-semibold text-lg">S</span>
              </span>
              <div className="leading-tight">
                <div className="font-display text-lg">{BUSINESS.name}</div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-frost-2/55">
                  Comfort, dialed in.
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm text-frost-2/60 max-w-sm leading-relaxed">
              Same-day furnace, A/C, and boiler service across Springfield, Columbus,
              and central Ohio. Family-feel crew. Honest pricing.
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-frost-2/45 mb-5">Reach us</div>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={callHref} className="text-frost hover:text-heat-2 transition-colors">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="text-frost-2/70">
                {BUSINESS.address}
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-frost-2/45 mb-5">Services</div>
            <ul className="space-y-3 text-sm text-frost-2/70">
              <li>Furnace repair & install</li>
              <li>A/C service & replacement</li>
              <li>Boilers & hydronic</li>
              <li>Heat pumps & mini-splits</li>
              <li>Indoor air quality</li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-frost-2/45 mb-5">Visit</div>
            <ul className="space-y-3 text-sm text-frost-2/70">
              <li><a href="#services" className="hover:text-frost transition-colors">Services</a></li>
              <li><a href="#why" className="hover:text-frost transition-colors">Why us</a></li>
              <li><a href="#work" className="hover:text-frost transition-colors">Work</a></li>
              <li><a href="#reviews" className="hover:text-frost transition-colors">Reviews</a></li>
              <li><a href="#faq" className="hover:text-frost transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-frost-2/45">
          <div>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</div>
          <div>Springfield · Columbus · Central Ohio</div>
        </div>
      </div>

      {/* Big watermark */}
      <div className="overflow-hidden">
        <div className="font-display font-light text-[clamp(80px,18vw,260px)] leading-[0.85] tracking-tighter text-stroke text-center pb-8 select-none">
          Springfield H&A
        </div>
      </div>
    </footer>
  )
}
