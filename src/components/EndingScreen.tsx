import { AlertTriangle, CheckCircle2, RotateCcw, ShieldCheck, XCircle } from 'lucide-react';
import { CLUES, ENDINGS } from '../data/story';
import { ChoiceLogEntry, ClueId, EndingId } from '../types/game';

interface EndingScreenProps {
  endingId: EndingId;
  ethics: number;
  trust: number;
  collectedClues: ClueId[];
  choiceLog: ChoiceLogEntry[];
  gotPhished: boolean;
  onRestart: () => void;
}

const ETHICS_PRINCIPLES = [
  {
    title: '1. 확인 없는 유포 멈추기 & 조작·딥페이크 판별',
    description:
      '출처가 불분명한 사진, 대화 캡처, 음성 파일은 공유하기 전에 촬영 시간대·문맥·합성 흔적을 먼저 의심하고 검증하는 태도가 필요합니다.',
  },
  {
    title: '2. 방관·은폐가 아닌 책임 있는 개입',
    description:
      '온라인 집단 따돌림 상황에서 침묵이나 거짓 은폐는 피해를 방치합니다. 유포 중단 요청, 당사자 지지, 신뢰할 수 있는 교사·기관 연계가 필요합니다.',
  },
  {
    title: '3. 보복성 신상 털기(2차 가해) 금지',
    description:
      '가해자의 잘못을 밝히더라도 사적 대화나 개인정보를 무단으로 박제·유포하는 것은 또 다른 디지털 폭력이 됩니다.',
  },
  {
    title: '4. 피싱 링크 및 계정 보안 습관',
    description:
      '공식 도메인 여부와 HTTPS 암호화를 확인하지 않은 채 외부 로그인 링크를 누르면 계정 탈취와 추가 스팸 피해로 이어집니다.',
  },
];

export function EndingScreen({
  endingId,
  ethics,
  trust,
  collectedClues,
  choiceLog,
  gotPhished,
  onRestart,
}: EndingScreenProps) {
  const ending = ENDINGS[endingId];
  const allClueIds = Object.keys(CLUES) as ClueId[];

  const toneIcon =
    ending.tone === 'positive' ? (
      <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
    ) : ending.tone === 'warning' ? (
      <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0" />
    ) : (
      <XCircle className="w-6 h-6 text-rose-400 shrink-0" />
    );

  const toneBorder =
    ending.tone === 'positive'
      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
      : ending.tone === 'warning'
        ? 'border-amber-500/30 bg-amber-500/10 text-amber-300'
        : 'border-rose-500/30 bg-rose-500/10 text-rose-300';

  return (
    <div className="min-h-screen bg-[#0F141B] text-slate-100 py-10 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-400">
              사건 종료 보고서 · {ending.code}
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
              {toneIcon}
              <span>{ending.title}</span>
            </h1>
            <p className="text-sm text-slate-300">{ending.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onRestart}
            className="min-h-11 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            <span>다시 플레이</span>
          </button>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#171E28] border border-white/10 p-5">
            <div className="text-xs text-slate-400">최종 디지털 윤리 지수</div>
            <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-white">
              {ethics} / 100
            </div>
            <div className="mt-1 text-xs text-slate-400">
              {ethics >= 75 ? '높음 · 책임 있는 판단' : ethics >= 50 ? '보통 · 일부 보완 필요' : '주의 · 재검토 필요'}
            </div>
          </div>

          <div className="rounded-xl bg-[#171E28] border border-white/10 p-5">
            <div className="text-xs text-slate-400">학급 신뢰도</div>
            <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-white">
              {trust} / 100
            </div>
            <div className="mt-1 text-xs text-slate-400">
              {trust >= 70 ? '친구들이 당신의 중재를 신뢰합니다' : '대화 방식에서 신뢰 손실이 있었습니다'}
            </div>
          </div>

          <div className="rounded-xl bg-[#171E28] border border-white/10 p-5">
            <div className="text-xs text-slate-400">수집한 핵심 단서</div>
            <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-white">
              {collectedClues.length} / {allClueIds.length}
            </div>
            <div className="mt-1 text-xs text-slate-400">
              {gotPhished ? '주의: 피싱 링크 클릭 이력 있음' : '피싱 링크 보안 위협 차단'}
            </div>
          </div>
        </section>

        <section className="rounded-2xl bg-[#171E28] border border-white/10 p-6 space-y-4">
          <h2 className="text-base font-semibold text-white">사건 이후 이야기</h2>
          <div className="space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            {ending.epilogue.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className={`mt-4 rounded-xl border p-4 text-sm leading-relaxed ${toneBorder}`}>
            <span className="font-semibold block mb-1">디지털 윤리 총평</span>
            {ending.ethicalFeedback}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#171E28] border border-white/10 p-6 space-y-4">
            <h2 className="text-base font-semibold text-white">단서 확보 현황</h2>
            <ul className="space-y-3">
              {allClueIds.map((id) => {
                const clue = CLUES[id];
                const found = collectedClues.includes(id);
                return (
                  <li
                    key={id}
                    className="rounded-xl bg-[#0F141B] border border-white/10 p-4 flex items-start gap-3"
                  >
                    {found ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
                    )}
                    <div className="space-y-1">
                      <div className="text-sm font-medium text-slate-100">
                        {clue.title}
                        <span className="text-xs text-slate-400 font-normal ml-2">
                          · {found ? '확보 완료' : '미확보'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{clue.summary}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#171E28] border border-white/10 p-6 space-y-4">
            <h2 className="text-base font-semibold text-white">내가 내린 주요 선택</h2>
            <ul className="space-y-3">
              {choiceLog.map((entry, idx) => (
                <li
                  key={`${entry.nodeId}-${idx}`}
                  className="rounded-xl bg-[#0F141B] border border-white/10 p-4 space-y-1.5"
                >
                  <div className="text-xs text-slate-400">
                    {entry.chapterTitle} · 윤리 {entry.ethicsDelta >= 0 ? `+${entry.ethicsDelta}` : entry.ethicsDelta} · 신뢰{' '}
                    {entry.trustDelta >= 0 ? `+${entry.trustDelta}` : entry.trustDelta}
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">{entry.choiceLabel}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-2xl bg-[#171E28] border border-white/10 p-6 space-y-4">
          <h2 className="text-base font-semibold text-white">실생활 디지털 윤리 핵심 원칙</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ETHICS_PRINCIPLES.map((item) => (
              <div key={item.title} className="rounded-xl bg-[#0F141B] border border-white/10 p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-blue-300">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
