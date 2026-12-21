import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "게임 가이드 & 공략 | 과일 합치기 (Fruit Merge)",
  description:
    "과일 합치기(Fruit Merge) 조작법, 10단계 과일 진화 순서, 계단식 고득점 공략, 위험선 관리 팁을 안내합니다.",
};

const STAGES = [
  { stage: 1, name: "블루베리 (Blueberry)", tip: "구석 정리 및 초반 연쇄의 출발점입니다." },
  { stage: 2, name: "딸기 (Strawberry)", tip: "작은 과일 묶음으로 빠르게 단계를 올립니다." },
  { stage: 3, name: "포도 (Grape)", tip: "중앙이 비었을 때 굴려서 합치기 좋습니다." },
  { stage: 4, name: "귤 (Orange)", tip: "중소형 전환 구간으로 밑 깔림을 피하세요." },
  { stage: 5, name: "레몬 (Lemon)", tip: "틈에 끼지 않게 낙하 위치를 잡습니다." },
  { stage: 6, name: "배 (Pear)", tip: "큰 과일 쪽으로 붙여 배치하는 편이 유리합니다." },
  { stage: 7, name: "사과 (Apple)", tip: "충돌 반동이 커지므로 탑이 무너지지 않게 조절합니다." },
  { stage: 8, name: "복숭아 (Peach)", tip: "한쪽 벽면 근처로 유도해 공간 낭비를 줄입니다." },
  { stage: 9, name: "파인애플 (Pineapple)", tip: "두 개를 합치면 최종 목표인 수박이 됩니다." },
  { stage: 10, name: "수박 (Watermelon)", tip: "구석에 고정해 두고 보드 구조를 유지하세요." },
];

export default function GuidePage() {
  return (
    <main className="mx-auto min-h-screen max-w-2xl px-4 py-8 text-slate-900">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-green-800">과일 합치기 가이드 & 공략</h1>
        <Link href="/" className="rounded-lg bg-white px-3 py-1.5 text-sm font-semibold shadow">
          게임으로 돌아가기
        </Link>
      </div>

      <section className="space-y-4 rounded-2xl bg-white p-6 shadow-sm border border-amber-100">
        <h2 className="text-lg font-bold">기본 조작과 종료 조건</h2>
        <p className="text-sm leading-relaxed text-slate-700">
          상단에서 과일이 떨어질 가로 위치를 정한 뒤 터치하거나 클릭해 투하합니다. 같은 단계의 과일 두 개가
          닿으면 다음 단계로 합쳐지며 점수가 올라가고, 과일이 상단 빨간 점선 위험선을 일정 시간 넘기면
          게임이 끝납니다.
        </p>

        <h2 className="pt-2 text-lg font-bold">고득점 계단식 전략</h2>
        <p className="text-sm leading-relaxed text-slate-700">
          가장 큰 과일(수박·파인애플)을 왼쪽 또는 오른쪽 끝 구석에 고정하고, 그 옆과 위에 작은 과일부터
          순차적으로 쌓아 올리세요. 다음 과일 미리보기를 보며 큰 과일 사이에 작은 과일이 끼지 않게
          관리하는 것이 핵심입니다.
        </p>

        <h2 className="pt-2 text-lg font-bold">10단계 과일 진화 순서</h2>
        <ol className="space-y-2 text-sm text-slate-700">
          {STAGES.map((s) => (
            <li key={s.stage} className="rounded-xl bg-amber-50/70 px-4 py-2.5">
              <span className="font-semibold">
                {s.stage}단계. {s.name}
              </span>
              <p className="mt-0.5 text-xs text-slate-600">{s.tip}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
