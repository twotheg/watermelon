import Link from "next/link";
import SuikaGame from "@/components/SuikaGame";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FFF8E7] text-slate-900">
      <SuikaGame />

      <section
        aria-label="게임 안내 및 정책 링크"
        className="mx-auto w-full max-w-md px-4 pb-12 pt-2 space-y-4"
      >
        <div className="rounded-2xl bg-white p-5 shadow-sm border border-amber-100 space-y-2">
          <h2 className="text-base font-bold text-green-800">과일 합치기 (Fruit Merge) 안내</h2>
          <p className="text-xs leading-relaxed text-slate-600">
            같은 과일을 합쳐 10단계 수박을 만드는 무료 물리 퍼즐 게임입니다. 조작법, 단계별 팁,
            정책 문서는 아래 전용 페이지에서 확인할 수 있습니다.
          </p>
          <nav aria-label="사이트 메뉴" className="flex flex-wrap gap-3 pt-2 text-xs font-semibold text-green-700">
            <Link href="/guide" className="underline underline-offset-2">
              게임 가이드
            </Link>
            <Link href="/privacy" className="underline underline-offset-2">
              개인정보처리방침
            </Link>
            <Link href="/terms" className="underline underline-offset-2">
              이용약관
            </Link>
          </nav>
        </div>

        <footer className="px-2 text-center text-[11px] text-slate-500">
          © 2026 Fruit Merge PWA. All rights reserved.
        </footer>
      </section>
    </div>
  );
}
