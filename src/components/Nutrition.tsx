import { nutrition } from '../product';

export default function Nutrition() {
  return (
    <section className="bg-[#1f2a1d] py-16 sm:py-20 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            한눈에 보는 <span className="text-[#85AB8B]">스펙</span>
          </h2>
          <p className="mt-3 text-white/70 text-sm sm:text-base">
            가볍게 즐기기 좋은 아보카도 오일 베이크 나쵸칩.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {nutrition.map((n) => {
            const isTodo = n.value.includes('{{TODO}}');
            return (
              <div
                key={n.label}
                className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center"
              >
                <div className="text-xs uppercase tracking-wide text-white/50 mb-2">
                  {n.label}
                </div>
                <div
                  className={`text-xl sm:text-2xl font-semibold ${
                    isTodo ? 'text-white/40 italic' : 'text-[#85AB8B]'
                  }`}
                >
                  {isTodo ? '추후 표기' : n.value}
                </div>
                {n.note && (
                  <div className="mt-1.5 text-xs text-white/50">{n.note}</div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-white/40">
          ※ 정확한 열량·당류·나트륨 등 영양정보는 상품 상세 페이지를 확인해 주세요.
        </p>
      </div>
    </section>
  );
}
