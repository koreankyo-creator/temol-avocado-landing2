# 테몰 아보카도칩스 씨솔트맛 — 제품 랜딩

SugarNope에서 판매하는 **[테몰] 아보카도칩스 씨솔트맛** 단일 제품 랜딩 페이지.

> 건강한 아보카도 오일로 구워낸 나쵸칩

## 스택

- Vite + React 18 + TypeScript
- Tailwind CSS 3.4
- lucide-react (아이콘)

## 개발

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 프로덕션 빌드 → dist/
npm run preview  # 빌드 결과 미리보기
```

## 구조

- `src/product.ts` — 제품 정보·가격·카피·구매 링크 상수 (한 곳에서 수정)
- `src/components/` — Nav · Hero · Features · Nutrition · BuyCTA · Footer · BuyButton
- `public/avocado-chips.png` — 제품 이미지

## 배포 (Vercel)

이 리포를 Vercel에서 import하면 Vite 프리셋이 자동 감지됩니다.

- Framework Preset: **Vite**
- Build Command: `npm run build`
- Output Directory: `dist`

## 참고

영양 수치(열량·당류 등)는 상품 페이지에서 확인되지 않아 `src/product.ts`의
`nutrition` 배열에 `{{TODO}}` 플레이스홀더로 두었습니다. 실제 값으로 교체하세요.
구매 버튼은 모두 [SugarNope 상품 페이지](https://sugarnope.com/product/테몰-아보카도칩스-씨솔트맛/89/category/26/display/1/)로 연결됩니다.
