import SuikaGame from "@/components/SuikaGame";

const EVOLUTION_STAGES = [
  {
    stage: 1,
    ko: "블루베리",
    en: "Blueberry",
    note: "가장 작은 기본 과일로 초반 구석 공간을 정리하거나 연쇄 합성의 발판을 만들기 좋습니다.",
  },
  {
    stage: 2,
    ko: "딸기",
    en: "Strawberry",
    note: "초반 점수를 빠르게 쌓고 작은 과일들을 묶어 다음 단계로 넘어가기 쉬운 소형 과일입니다.",
  },
  {
    stage: 3,
    ko: "포도",
    en: "Grape",
    note: "보드의 틈이나 경사면에서 굴려 합치기 좋으며, 판 중앙이 비었을 때 효율적으로 활용할 수 있습니다.",
  },
  {
    stage: 4,
    ko: "귤",
    en: "Orange",
    note: "소형에서 중형으로 넘어가는 구간으로, 작은 과일이 밑에 깔리지 않게 순서를 맞추는 것이 중요합니다.",
  },
  {
    stage: 5,
    ko: "레몬",
    en: "Lemon",
    note: "부피가 커지기 시작하므로 불규칙한 틈에 끼지 않도록 낙하 위치를 신중히 골라야 합니다.",
  },
  {
    stage: 6,
    ko: "배",
    en: "Pear",
    note: "한쪽 벽면이나 큰 과일 근처로 유도해 배치하면 이후 연쇄 합성을 이어가기 수월합니다.",
  },
  {
    stage: 7,
    ko: "사과",
    en: "Apple",
    note: "낙하할 때 주변 과일을 밀어낼 수 있으므로 이미 쌓인 과일 탑이 무너지지 않게 각도를 조절하세요.",
  },
  {
    stage: 8,
    ko: "복숭아",
    en: "Peach",
    note: "보드의 가로 폭에서 적지 않은 면적을 차지하므로 고정해 둔 큰 과일 쪽으로 붙여서 합치는 전략이 유리합니다.",
  },
  {
    stage: 9,
    ko: "파인애플",
    en: "Pineapple",
    note: "최종 단계 직전 과일로, 두 개가 만나면 목표인 수박으로 진화하며 높은 점수를 줍니다.",
  },
  {
    stage: 10,
    ko: "수박",
    en: "Watermelon",
    note: "최종 진화 과일로 큰 점수를 획득하고, 구석에 자리 잡으면 보드 공간을 깔끔하게 정리하는 데 도움이 됩니다.",
  },
];

const FAQS = [
  {
    q: "과일 합치기(Fruit Merge)는 어떻게 플레이하나요?",
    a: "화면 상단에서 과일이 떨어질 위치를 고른 뒤 터치하거나 클릭하면 과일이 낙하합니다. 동일한 과일 두 개가 부딪히면 한 단계 더 큰 과일로 합쳐지며 점수가 올라가고, 과일이 상단 빨간색 위험 경계선을 일정 시간 넘기면 게임 오버가 됩니다.",
  },
  {
    q: "고득점을 위한 핵심 공략법은 무엇인가요?",
    a: "가장 큰 과일인 수박과 파인애플을 왼쪽이나 오른쪽 끝 한쪽 구석에 몰아두고, 그 옆과 위에 작은 과일부터 단계별로 쌓아 올리는 계단식 배치가 효과적입니다. 상단의 다음 과일 미리보기를 확인하며 합칠 자리를 미리 확보해 두면 연쇄 병합을 만들기 쉽습니다.",
  },
  {
    q: "최고 점수와 설정은 어디에 저장되나요?",
    a: "회원가입 없이 바로 플레이할 수 있으며, 최고 점수와 사운드·언어 설정은 이용 중인 브라우저의 로컬 저장소(localStorage)에 저장됩니다. 브라우저 캐시나 사이트 데이터를 지우면 기록도 함께 초기화될 수 있습니다.",
  },
  {
    q: "모바일 홈 화면이나 앱 환경에서도 실행되나요?",
    a: "모바일과 데스크톱 웹 브라우저에서 바로 즐길 수 있으며, PWA(Progressive Web App) 및 설치 기능을 지원하는 환경에서는 홈 화면이나 앱 형태로 편리하게 실행할 수 있습니다.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FFF8E7] text-slate-900">
      <SuikaGame />

      <section
        aria-label="게임 가이드 및 자주 묻는 질문"
        className="mx-auto w-full max-w-md px-4 pb-12 pt-2 space-y-6"
      >
        <article className="rounded-2xl bg-white p-6 shadow-sm border border-amber-100 space-y-4">
          <h2 className="text-xl font-bold text-green-800">
            과일 합치기 (Fruit Merge) 게임 가이드 & 공략
          </h2>
          <p className="text-sm leading-relaxed text-slate-700">
            과일 합치기는 떨어지는 과일의 위치와 물리적 충돌, 굴러가는 움직임을 활용해 같은 종류의 과일을 합쳐 나가는 캐주얼 퍼즐 게임입니다. 규칙은 직관적이지만 과일마다 크기와 무게 중심이 다르기 때문에 공간 배분과 낙하 순서가 최종 점수를 크게 좌우합니다.
          </p>
          <p className="text-sm leading-relaxed text-slate-700">
            큰 과일 사이에 작은 과일이 끼면 원하는 시점에 합치기 어려워집니다. 큰 과일은 한쪽 끝으로 모으고 작은 과일부터 차례로 쌓아 올리는 계단식 구조를 유지하면 연쇄 병합을 만들기가 훨씬 수월합니다.
          </p>
        </article>

        <article className="rounded-2xl bg-white p-6 shadow-sm border border-amber-100 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            과일 진화 순서 (1단계 ~ 10단계)
          </h2>
          <ol className="space-y-2.5 text-sm text-slate-700">
            {EVOLUTION_STAGES.map((item) => (
              <li
                key={item.stage}
                className="rounded-xl bg-amber-50/60 px-3.5 py-2.5 border border-amber-100/80"
              >
                <div className="font-semibold text-slate-900">
                  {item.stage}단계. {item.ko} ({item.en})
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  {item.note}
                </p>
              </li>
            ))}
          </ol>
        </article>

        <article className="rounded-2xl bg-white p-6 shadow-sm border border-amber-100 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            자주 묻는 질문 (FAQ)
          </h2>
          <div className="space-y-4 text-sm">
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                className="border-b border-slate-100 pb-3 last:border-b-0 last:pb-0"
              >
                <h3 className="font-semibold text-slate-900">{faq.q}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </article>

        <footer className="rounded-2xl bg-white/80 p-5 text-xs text-slate-500 border border-amber-100 space-y-2">
          <div className="font-semibold text-slate-700">
            과일 합치기 (Fruit Merge) 정보 안내
          </div>
          <p className="leading-relaxed">
            개인정보처리방침 · 이용약관 · 문의 안내: 본 웹 게임은 별도 회원 가입 없이 무료로 플레이할 수 있으며, 최고 점수와 환경 설정은 브라우저 로컬 저장소(localStorage)에 보관됩니다. 서비스 품질 개선 및 광고 제공을 위해 쿠키 또는 유사 기술이 사용될 수 있습니다.
          </p>
          <p className="text-[11px] text-slate-400">
            © 2026 Fruit Merge PWA. All rights reserved.
          </p>
        </footer>
      </section>
    </div>
  );
}
