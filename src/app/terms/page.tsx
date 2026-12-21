import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "이용약관 | 과일 합치기 (Fruit Merge)",
  description: "과일 합치기(Fruit Merge) 이용 조건, 면책 및 지식재산 안내입니다.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-2xl px-4 py-8 text-slate-900">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-green-800">이용약관</h1>
        <Link href="/" className="rounded-lg bg-white px-3 py-1.5 text-sm font-semibold shadow">
          게임으로 돌아가기
        </Link>
      </div>

      <section className="space-y-4 rounded-2xl bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-sm border border-amber-100">
        <h2 className="text-base font-bold text-slate-900">1. 서비스 제공</h2>
        <p>
          본 서비스는 웹 브라우저 및 PWA 환경에서 무료로 제공되는 물리 퍼즐 게임입니다. 기능 개선이나
          점검을 위해 사전 예고 없이 일부 화면이나 기록 방식이 변경될 수 있습니다.
        </p>
        <h2 className="text-base font-bold text-slate-900">2. 책임 제한</h2>
        <p>
          게임 기록은 로컬 환경에 의존하므로 기기 변경, 브라우저 초기화, 네트워크 오류로 인한 데이터
          유실에 대해서는 별도의 복구 의무를 지지 않습니다.
        </p>
        <h2 className="text-base font-bold text-slate-900">3. 권리</h2>
        <p>
          UI 구성, 코드 및 가이드 문안의 권리는 운영자에게 있으며, 무단 복제·재배포를 제한합니다.
        </p>
      </section>
    </main>
  );
}
