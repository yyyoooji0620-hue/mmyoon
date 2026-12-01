import { useState } from 'react';
import { MessageSquareWarning, Play, RotateCcw, ScanSearch, ShieldCheck } from 'lucide-react';
import { ASSETS } from '../data/story';

interface TitleScreenProps {
  hasSavedSession: boolean;
  onStartNew: () => void;
  onResume?: () => void;
}

export function TitleScreen({ hasSavedSession, onStartNew, onResume }: TitleScreenProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="min-h-screen bg-[#0F141B] text-slate-100 flex flex-col">
      <header className="w-full max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-8 border-b border-white/10">
        <span className="font-serif text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
          단톡방의 그림자
        </span>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-slate-400">
          <a href="#premise" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            사건 개요
          </a>
          <a href="#howto" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            플레이 방법
          </a>
          <a href="#ethics" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            다루는 주제
          </a>
        </nav>
        <button
          type="button"
          onClick={onStartNew}
          className="min-h-10 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          게임 시작
        </button>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-10 lg:py-14 flex flex-col justify-center gap-12">
        <section id="premise" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="text-xs font-medium text-slate-400">
              7개 챕터 풀 스토리 · 예상 플레이 시간 15분 · 멀티 엔딩 5종
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight [text-wrap:balance]">
              금요일 밤 11시, 단톡방에 올라온 한 장의 사진
            </h1>

            <p className="text-base text-slate-300 leading-relaxed max-w-xl">
              늦은 밤 학급 단체 대화방에 정체를 알 수 없는 복도 사진과 수상한 링크,
              조작된 대화 캡처와 딥보이스 음성까지 연달아 퍼져나갑니다.
              6개의 대화방을 오가며 디지털 단서를 검증하고, 배후의 진실과 친구들을 지켜낼 수 있을까요?
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartNew}
                className="min-h-11 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 shadow-lg shadow-blue-950/50"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{hasSavedSession ? '처음부터 새로 시작' : '게임 시작'}</span>
              </button>

              {hasSavedSession && onResume && (
                <button
                  type="button"
                  onClick={onResume}
                  className="min-h-11 px-5 py-3 rounded-xl bg-[#171E28] hover:bg-[#1F2836] border border-white/15 text-slate-100 text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>진행 중인 대화 이어하기</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] rounded-2xl overflow-hidden border border-white/10 bg-[#171E28]">
              {!imgError ? (
                <img
                  src={ASSETS.titleVisual}
                  alt="어두운 책상 위 알림이 켜진 스마트폰 일러스트"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-slate-400">
                  <MessageSquareWarning className="w-10 h-10 mb-3 text-blue-400" />
                  <p className="text-sm font-medium text-slate-200">단톡방의 그림자</p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F141B]/90 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 text-xs text-slate-300">
                <span>2-3반 전체 단톡방 · 참여자 24명</span>
                <span className="font-mono tabular-nums text-slate-400">23:12</span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="howto"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/10"
        >
          <div className="rounded-xl bg-[#171E28] border border-white/10 p-5 space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <MessageSquareWarning className="w-4 h-4 text-blue-400 shrink-0" />
              <span>01. 6개 대화방과 1:1 DM 탐색</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              전체 단톡방의 여론을 살피면서 서연·민호·지훈·방송부 유나·담임 선생님과의 대화를 오가며 숨겨진 진실을 추적하세요.
            </p>
          </div>

          <div className="rounded-xl bg-[#171E28] border border-white/10 p-5 space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <ScanSearch className="w-4 h-4 text-amber-400 shrink-0" />
              <span>02. 4종의 디지털 포렌식 검증</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              사진 EXIF 분석, 피싱 URL 점검, 대화 캡처 위변조 검출, AI 딥보이스 스펙트럼 검증으로 특별 추리 선택지를 해금하세요.
            </p>
          </div>

          <div id="ethics" className="rounded-xl bg-[#171E28] border border-white/10 p-5 space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>03. 5가지 결말과 윤리 지표</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              팩트체크, 개인정보 보호, 딥페이크 경계, 보복성 신상 폭로 자제와 은폐 거부 등 7개 장의 선택이 최종 결말을 바꿉니다.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
