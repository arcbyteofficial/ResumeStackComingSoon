import { ArrowRight, Globe, Mail, MessageSquare } from 'lucide-react'

const logo = '/logo_white.png'
export default function App() {
  return (
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col font-outfit selection:bg-[#f55536] selection:text-white overflow-x-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#f55536]/10 blur-3xl" />
        <div className="absolute right-[-120px] top-24 h-[280px] w-[280px] rounded-full bg-sky-200/30 blur-3xl" />
      </div>

      {/* Main Content */}
      <main className="relative flex-1 flex items-center justify-center px-6 py-12">
         <div className="max-w-3xl text-center space-y-6">
            <div className="flex items-center justify-center gap-3">
               <img 
                 src={logo} 
                 alt="ResumeStack" 
                 className="w-8 h-8 lg:w-10 lg:h-10 object-contain invert" 
               />
               <span className="text-xl lg:text-2xl font-bold tracking-tighter text-black">ResumeStack</span>
            </div>

            <h1 className="text-[40px] sm:text-[56px] lg:text-[72px] font-bold text-black tracking-[-0.04em] leading-[0.95]">
               We are brewing
               <br />
               something special
            </h1>

            <p className="mx-auto max-w-2xl text-base sm:text-lg lg:text-xl font-medium leading-relaxed text-[#6f6f6f]">
               ResumeStack is getting ready to launch a sharper digital experience.
               We&apos;re putting the final details in place and will be live soon.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
               <a
                  href="https://arcbyte.co"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
               >
                  Visit ArcByte
                  <ArrowRight className="h-4 w-4" />
               </a>
               <a
                  href="mailto:hello@arcbyte.co"
                  className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:border-[#f55536]/40 hover:text-[#f55536]"
               >
                  <Mail className="h-4 w-4" />
                  Notify Me
               </a>
            </div>

         </div>
      </main>

      {/* Footer Contact */}
      <footer className="relative py-12 border-t border-gray-100 px-6 bg-white/70">
         <div className="max-w-6xl mx-auto flex flex-col items-center justify-center gap-10 text-[13px] text-[#888] font-medium">
            <div className="flex flex-col items-center gap-6">
               <span className="font-bold text-black/40 tracking-wide text-xs">Stay Connected</span>
                <div className="flex flex-row flex-wrap justify-center items-center gap-4 sm:gap-12">
                  <div className="flex items-center gap-2">
                     <Mail className="w-3.5 h-3.5 text-[#f55536]" />
                     <span className="text-black text-[13px]">hello@arcbyte.co</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <Globe className="w-3.5 h-3.5 text-[#f55536]" />
                     <span className="text-black text-[13px]">arcbyte.co</span>
                  </div>
               </div>
            </div>

            <div className="flex items-center gap-3">
               {[
                 { Icon: Globe, href: "https://arcbyte.co" },
                 { Icon: Mail, href: "mailto:hello@arcbyte.co" },
                 { Icon: MessageSquare, href: "https://wa.me/9380221281" }
               ].map((item, i) => (
                  <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-white hover:border-[#f55536]/50 hover:shadow-lg transition-all group">
                     <item.Icon className="w-4 h-4 text-gray-400 group-hover:text-[#f55536] transition-colors" />
                  </a>
               ))}
            </div>
         </div>
      </footer>
    </div>
  )
}
