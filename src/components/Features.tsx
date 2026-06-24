import { features } from '../product';

export default function Features() {
  return (
    <section className="bg-[#f6f3ec] py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#1f2a1d] tracking-tight">
            왜 <span className="text-[#336443]">아보카도칩스</span>일까요?
          </h2>
          <p className="mt-3 text-[#4b5b47] text-sm sm:text-base">
            튀기지 않고 구워낸 한 봉, 가볍게 즐기는 짭조름함.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl bg-white/70 border border-white/70 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#e3ecdb] text-[#336443] mb-4 transition-colors group-hover:bg-[#336443] group-hover:text-white">
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-[#1f2a1d] mb-1.5">
                {f.title}
              </h3>
              <p className="text-sm text-[#4b5b47] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
