import { useState } from 'react';
import {
  AlertTriangle,
  AudioWaveform,
  CheckCircle2,
  Eye,
  FileSearch,
  Lock,
  MessageSquareWarning,
  ScanSearch,
  ShieldAlert,
  Volume2,
  X,
} from 'lucide-react';
import { ASSETS } from '../data/story';
import { ClueId, EvidenceMode } from '../types/game';

interface EvidenceModalProps {
  mode: EvidenceMode | null;
  collectedClues: ClueId[];
  onClose: () => void;
  onUnlockClue: (clueId: ClueId) => void;
}

const WAVEFORM_BARS = [
  24, 48, 72, 36, 86, 62, 30, 90, 58, 42, 76, 84, 38, 66, 92, 52, 28, 74, 60, 44, 82, 54, 34, 70,
  46, 88, 40, 64, 32, 50,
];

export function EvidenceModal({
  mode,
  collectedClues,
  onClose,
  onUnlockClue,
}: EvidenceModalProps) {
  const [photoTab, setPhotoTab] = useState<'original' | 'forensics' | 'exif'>('original');
  const [chatTab, setChatTab] = useState<'preview' | 'inspect'>('preview');
  const [audioTab, setAudioTab] = useState<'waveform' | 'spectrum'>('waveform');
  const [imgError, setImgError] = useState(false);

  if (!mode) return null;

  const isExifCollected = collectedClues.includes('clue_exif');
  const isPhishingCollected = collectedClues.includes('clue_phishing');
  const isChatForgeCollected = collectedClues.includes('clue_chat_forge');
  const isVoiceCollected = collectedClues.includes('clue_voice');

  const headerConfig: Record<
    EvidenceMode,
    { title: string; subtitle: string; icon: 'photo' | 'url' | 'chatlog' | 'audio' }
  > = {
    photo: {
      title: '사진 정밀 분석 · 파일 검증',
      subtitle: '이미지 조작 흔적과 메타데이터(EXIF)를 확인하세요',
      icon: 'photo',
    },
    url: {
      title: '링크 안전 검사 · URL 진단',
      subtitle: '웹사이트 주소 구조와 보안 인증 여부를 확인하세요',
      icon: 'url',
    },
    chatlog: {
      title: '대화 캡처 위변조 분석 · 픽셀/시각 검증',
      subtitle: '메신저 화면 내 시간 모순과 위조 생성기 흔적을 확인하세요',
      icon: 'chatlog',
    },
    audio: {
      title: '음성 파일 딥보이스 검증 · 스펙트럼 진단',
      subtitle: '주파수 대역 절단과 AI 합성 엔진 태그를 확인하세요',
      icon: 'audio',
    },
  };

  const currentHeader = headerConfig[mode];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="evidence-modal-title"
    >
      <div className="w-full max-w-2xl rounded-2xl bg-[#171E28] border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            {currentHeader.icon === 'photo' && <ScanSearch className="w-5 h-5 text-blue-400 shrink-0" />}
            {currentHeader.icon === 'url' && <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />}
            {currentHeader.icon === 'chatlog' && (
              <MessageSquareWarning className="w-5 h-5 text-violet-400 shrink-0" />
            )}
            {currentHeader.icon === 'audio' && (
              <AudioWaveform className="w-5 h-5 text-rose-400 shrink-0" />
            )}
            <div className="min-w-0">
              <h2
                id="evidence-modal-title"
                className="text-base font-semibold text-slate-100 truncate"
              >
                {currentHeader.title}
              </h2>
              <p className="text-xs text-slate-400 truncate">{currentHeader.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-w-10 min-h-10 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors focus-visible:outline-2 focus-visible:outline-blue-500"
            aria-label="창 닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          {mode === 'photo' && (
            <>
              <div
                className="flex items-center gap-1 p-1 rounded-lg bg-[#0F141B] border border-white/10"
                role="tablist"
                aria-label="사진 분석 모드"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={photoTab === 'original'}
                  onClick={() => setPhotoTab('original')}
                  className={`flex-1 min-h-10 px-3 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 ${
                    photoTab === 'original'
                      ? 'bg-[#1F2836] text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>원본 보기</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={photoTab === 'forensics'}
                  onClick={() => setPhotoTab('forensics')}
                  className={`flex-1 min-h-10 px-3 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 ${
                    photoTab === 'forensics'
                      ? 'bg-[#1F2836] text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <ScanSearch className="w-3.5 h-3.5" />
                  <span>편집 흔적 탐지</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={photoTab === 'exif'}
                  onClick={() => setPhotoTab('exif')}
                  className={`flex-1 min-h-10 px-3 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 ${
                    photoTab === 'exif'
                      ? 'bg-[#1F2836] text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <FileSearch className="w-3.5 h-3.5" />
                  <span>EXIF 메타데이터</span>
                </button>
              </div>

              {photoTab !== 'exif' ? (
                <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#0F141B] aspect-4/3">
                  {!imgError ? (
                    <img
                      src={ASSETS.evidencePhoto}
                      alt="교무실 앞 복도 제보 사진"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className={`w-full h-full object-cover transition-all duration-200 ${
                        photoTab === 'forensics' ? 'contrast-125 brightness-110' : ''
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-6 text-center">
                      <ScanSearch className="w-8 h-8 mb-2 text-slate-500" />
                      <p className="text-sm font-medium text-slate-300">교무실 앞 복도 제보 사진</p>
                    </div>
                  )}

                  {photoTab === 'forensics' && (
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute right-[24%] top-[24%] w-[28%] h-[50%] border-2 border-amber-400 bg-amber-400/10 rounded-md flex items-end justify-center p-2">
                        <span className="text-[11px] font-medium text-amber-200 bg-[#0F141B]/90 px-2 py-1 rounded">
                          합성 경계 및 압축 노이즈 불일치 탐지
                        </span>
                      </div>
                      <div className="absolute left-3 top-3 border border-amber-400/80 bg-[#0F141B]/90 px-2.5 py-1 rounded text-[11px] text-amber-200">
                        시각 표기 오류: [UTC] 기준 23:17
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl bg-[#0F141B] border border-white/10 p-5 space-y-3">
                  <div className="text-xs font-medium text-slate-400">
                    이미지 파일 상세 정보 · 교무실 앞 복도 제보 사진.jpg
                  </div>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="p-3 rounded-lg bg-[#171E28] border border-white/10">
                      <dt className="text-xs text-slate-400">표기된 촬영 시각</dt>
                      <dd className="mt-1 font-mono text-amber-300 tabular-nums">
                        2024-11-09 23:17:34 [UTC]
                      </dd>
                    </div>
                    <div className="p-3 rounded-lg bg-[#171E28] border border-white/10">
                      <dt className="text-xs text-slate-400">한국 표준시(KST) 환산</dt>
                      <dd className="mt-1 font-mono text-rose-300 tabular-nums">
                        다음 날 오전 08:17:34 (밤 시간대 모순)
                      </dd>
                    </div>
                    <div className="p-3 rounded-lg bg-[#171E28] border border-white/10">
                      <dt className="text-xs text-slate-400">마지막 편집 소프트웨어</dt>
                      <dd className="mt-1 font-mono text-amber-300">MobilePhotoEdit v3.2</dd>
                    </div>
                    <div className="p-3 rounded-lg bg-[#171E28] border border-white/10">
                      <dt className="text-xs text-slate-400">파일 수정 시각</dt>
                      <dd className="mt-1 font-mono text-slate-200 tabular-nums">
                        오늘 22:41:09 (단톡방 공유 31분 전)
                      </dd>
                    </div>
                  </dl>
                  <p className="text-xs leading-relaxed text-slate-300 pt-1">
                    학교 공식 CCTV 영상이 아니라 모바일 편집 앱으로 가공된 이미지이며, 단톡방에 올라오기 31분 전에 생성되었습니다.
                  </p>
                </div>
              )}

              <div className="rounded-xl bg-[#0F141B] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-slate-100">
                    {isExifCollected
                      ? '단서 등록 완료 · 조작된 사진 메타데이터'
                      : '분석 결과를 사건 단서로 기록할 수 있습니다'}
                  </div>
                  <p className="text-xs text-slate-400">
                    {photoTab === 'original'
                      ? '상단의 [편집 흔적 탐지]와 [EXIF 메타데이터] 탭을 확인해 보세요.'
                      : '인물 주변 사각형 글리치 경계와 편집 시각 모순이 명확하게 드러났습니다.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onUnlockClue('clue_exif');
                    onClose();
                  }}
                  disabled={isExifCollected}
                  className={`min-h-10 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 transition-colors ${
                    isExifCollected
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 cursor-default'
                      : 'bg-blue-600 hover:bg-blue-500 text-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isExifCollected ? '단서 등록됨' : '단서로 등록하기'}</span>
                </button>
              </div>
            </>
          )}

          {mode === 'url' && (
            <>
              <div className="rounded-xl bg-[#0F141B] border border-white/10 p-4 space-y-3">
                <div className="text-xs font-medium text-slate-400">전달된 인터넷 주소(URL) 구조 분해</div>
                <div className="font-mono text-sm bg-[#171E28] border border-white/10 rounded-lg p-3.5 break-all flex flex-wrap items-center gap-1">
                  <span className="text-rose-400 font-semibold">http://</span>
                  <span className="text-amber-300 font-semibold">school-board-check.xyz</span>
                  <span className="text-slate-300">/login</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3.5 rounded-lg bg-[#171E28] border border-white/10 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-rose-300">
                      <Lock className="w-3.5 h-3.5" />
                      <span>보안 연결(HTTPS) 미적용</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      암호화되지 않은 http:// 연결로, 입력하는 아이디·비밀번호가 그대로 노출됩니다.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-[#171E28] border border-white/10 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>비공식 유사 도메인 (.xyz)</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      학교 공식 도메인(*.hs.kr / *.edu)이 아니며, 어제 새로 생성된 외부 피싱 의심 도메인입니다.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#0F141B] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-slate-100">
                    {isPhishingCollected
                      ? '단서 등록 완료 · 가짜 로그인 피싱 링크'
                      : '계정 탈취 위험이 있는 피싱 링크로 판별되었습니다'}
                  </div>
                  <p className="text-xs text-slate-400">
                    출처 불명의 로그인 유도 링크는 절대 클릭하거나 로그인하지 않아야 합니다.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onUnlockClue('clue_phishing');
                    onClose();
                  }}
                  disabled={isPhishingCollected}
                  className={`min-h-10 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 transition-colors ${
                    isPhishingCollected
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 cursor-default'
                      : 'bg-blue-600 hover:bg-blue-500 text-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isPhishingCollected ? '단서 등록됨' : '위험 링크 단서 등록'}</span>
                </button>
              </div>
            </>
          )}

          {mode === 'chatlog' && (
            <>
              <div
                className="flex items-center gap-1 p-1 rounded-lg bg-[#0F141B] border border-white/10"
                role="tablist"
                aria-label="대화 캡처 분석 모드"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={chatTab === 'preview'}
                  onClick={() => setChatTab('preview')}
                  className={`flex-1 min-h-10 px-3 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 ${
                    chatTab === 'preview'
                      ? 'bg-[#1F2836] text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>유출된 캡처 화면</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={chatTab === 'inspect'}
                  onClick={() => setChatTab('inspect')}
                  className={`flex-1 min-h-10 px-3 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 ${
                    chatTab === 'inspect'
                      ? 'bg-[#1F2836] text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <ScanSearch className="w-3.5 h-3.5" />
                  <span>위변조 정밀 검출</span>
                </button>
              </div>

              <div className="rounded-xl bg-[#0F141B] border border-white/10 p-4 space-y-4">
                <div className="max-w-sm mx-auto rounded-2xl bg-[#131922] border border-white/10 overflow-hidden shadow-lg">
                  <div
                    className={`px-4 py-2 bg-[#0B0F15] flex items-center justify-between text-[11px] font-mono tabular-nums ${
                      chatTab === 'inspect' ? 'ring-2 ring-rose-500/80 text-rose-300' : 'text-slate-400'
                    }`}
                  >
                    <span>23:05 {chatTab === 'inspect' ? '(! 상태바 시계)' : ''}</span>
                    <span>LTE · 84%</span>
                  </div>

                  <div className="px-4 py-2.5 border-b border-white/10 text-xs font-semibold text-slate-200">
                    정민호 · 1:1 대화
                  </div>

                  <div className="p-4 space-y-3 text-xs">
                    <div className="flex flex-col items-start space-y-1">
                      <span className="text-[11px] text-slate-400">정민호</span>
                      <div
                        className={`rounded-xl rounded-tl-sm bg-[#1F2836] px-3 py-2 text-slate-100 ${
                          chatTab === 'inspect'
                            ? 'ring-2 ring-amber-400/80 tracking-widest font-mono'
                            : ''
                        }`}
                      >
                        아 어차피 지훈이도 몰라. 서연이한테도 적당히 둘러댔어 ㅋㅋ
                      </div>
                      <span
                        className={`text-[10px] font-mono tabular-nums ${
                          chatTab === 'inspect' ? 'text-rose-400 font-bold' : 'text-slate-500'
                        }`}
                      >
                        23:42 {chatTab === 'inspect' ? '← 모순: 상태바(23:05)보다 미래 시각!' : ''}
                      </span>
                    </div>

                    <div className="flex flex-col items-end space-y-1">
                      <div
                        className={`rounded-xl rounded-tr-sm bg-blue-600/80 px-3 py-2 text-white ${
                          chatTab === 'inspect' ? 'ring-2 ring-amber-400/80' : ''
                        }`}
                      >
                        응 입조심만 하자
                      </div>
                      <span className="text-[10px] font-mono tabular-nums text-slate-500">23:43</span>
                    </div>
                  </div>
                </div>

                {chatTab === 'inspect' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="p-3 rounded-lg bg-[#171E28] border border-rose-500/30 space-y-1">
                      <div className="text-xs font-semibold text-rose-300">1. 타임라인 물리적 모순</div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        캡처 당시 폰 상단 시계는 23:05인데, 메시지 말풍선에는 23:42로 적혀 있어 실제 캡처가 불가능합니다.
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#171E28] border border-amber-500/30 space-y-1">
                      <div className="text-xs font-semibold text-amber-300">2. FakeChatMaker 패턴</div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        메신저 기본 폰트 자간과 말풍선 곡률이 다르고, 텍스트 주변에 JPEG 재압축 흔적이 검출되었습니다.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="rounded-xl bg-[#0F141B] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-slate-100">
                    {isChatForgeCollected
                      ? '단서 등록 완료 · 위변조된 1:1 대화 캡처본'
                      : '가짜 대화 생성기로 조작된 캡처본으로 판별되었습니다'}
                  </div>
                  <p className="text-xs text-slate-400">
                    {chatTab === 'preview'
                      ? '상단의 [위변조 정밀 검출] 탭을 눌러 시각 모순과 픽셀 흔적을 확인하세요.'
                      : '상태바 시계와 대화 시각의 모순이 확실한 조작 증거로 확인되었습니다.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onUnlockClue('clue_chat_forge');
                    onClose();
                  }}
                  disabled={isChatForgeCollected}
                  className={`min-h-10 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 transition-colors ${
                    isChatForgeCollected
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 cursor-default'
                      : 'bg-blue-600 hover:bg-blue-500 text-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isChatForgeCollected ? '단서 등록됨' : '위변조 단서 등록'}</span>
                </button>
              </div>
            </>
          )}

          {mode === 'audio' && (
            <>
              <div
                className="flex items-center gap-1 p-1 rounded-lg bg-[#0F141B] border border-white/10"
                role="tablist"
                aria-label="음성 분석 모드"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={audioTab === 'waveform'}
                  onClick={() => setAudioTab('waveform')}
                  className={`flex-1 min-h-10 px-3 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 ${
                    audioTab === 'waveform'
                      ? 'bg-[#1F2836] text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>음성 파형 & 대본</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={audioTab === 'spectrum'}
                  onClick={() => setAudioTab('spectrum')}
                  className={`flex-1 min-h-10 px-3 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 ${
                    audioTab === 'spectrum'
                      ? 'bg-[#1F2836] text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <AudioWaveform className="w-3.5 h-3.5" />
                  <span>딥보이스 스펙트럼</span>
                </button>
              </div>

              {audioTab === 'waveform' ? (
                <div className="rounded-xl bg-[#0F141B] border border-white/10 p-5 space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono">민호_실제통화녹음_추정.m4a</span>
                    <span className="font-mono tabular-nums">00:06 · 44.1kHz</span>
                  </div>

                  <div className="h-24 rounded-lg bg-[#171E28] border border-white/10 px-4 flex items-center gap-1.5">
                    {WAVEFORM_BARS.map((height, idx) => (
                      <div
                        key={idx}
                        className="flex-1 rounded-full bg-rose-400/75"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>

                  <div className="p-3.5 rounded-lg bg-[#171E28] border border-white/10 space-y-1">
                    <div className="text-xs font-medium text-slate-400">음성 인식 스크립트</div>
                    <p className="text-sm text-slate-100">
                      "어, 나 민호인데... 미안하다, 이번 일 그냥 한 번만 눈감아 주면 안 될까."
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl bg-[#0F141B] border border-white/10 p-5 space-y-3">
                  <div className="text-xs font-medium text-slate-400">
                    주파수 스펙트럼 및 오디오 헤더 정밀 진단
                  </div>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="p-3 rounded-lg bg-[#171E28] border border-rose-500/30">
                      <dt className="text-xs text-slate-400">고주파 스펙트럼 상태</dt>
                      <dd className="mt-1 font-mono text-rose-300">7.8 kHz 이상 일괄 절단됨</dd>
                    </div>
                    <div className="p-3 rounded-lg bg-[#171E28] border border-amber-500/30">
                      <dt className="text-xs text-slate-400">호흡음 · 공간 잔향</dt>
                      <dd className="mt-1 font-mono text-amber-300">0.0 dB (완전 무음 · 부자연스러움)</dd>
                    </div>
                    <div className="p-3 rounded-lg bg-[#171E28] border border-rose-500/30">
                      <dt className="text-xs text-slate-400">인코더 서명 메타데이터</dt>
                      <dd className="mt-1 font-mono text-rose-300">SynthVoice-KR-v2 (TTS)</dd>
                    </div>
                    <div className="p-3 rounded-lg bg-[#171E28] border border-white/10">
                      <dt className="text-xs text-slate-400">학습 샘플 추정</dt>
                      <dd className="mt-1 font-mono text-slate-200">학급 발표 영상 음성 추출 추정</dd>
                    </div>
                  </dl>
                  <p className="text-xs leading-relaxed text-slate-300 pt-1">
                    실제 통화 녹음이 아니라 공개된 짧은 목소리 샘플을 학습시켜 만든 AI 딥보이스 합성 파일입니다.
                  </p>
                </div>
              )}

              <div className="rounded-xl bg-[#0F141B] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-slate-100">
                    {isVoiceCollected
                      ? '단서 등록 완료 · AI 딥보이스 합성 음성 파일'
                      : 'AI 음성 합성(딥보이스)으로 조작된 파일입니다'}
                  </div>
                  <p className="text-xs text-slate-400">
                    {audioTab === 'waveform'
                      ? '상단의 [딥보이스 스펙트럼] 탭을 눌러 합성 흔적을 확인해 보세요.'
                      : '7.8kHz 대역 절단과 SynthVoice-KR-v2 생성 태그가 검출되었습니다.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onUnlockClue('clue_voice');
                    onClose();
                  }}
                  disabled={isVoiceCollected}
                  className={`min-h-10 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 transition-colors ${
                    isVoiceCollected
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 cursor-default'
                      : 'bg-blue-600 hover:bg-blue-500 text-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isVoiceCollected ? '단서 등록됨' : '딥보이스 단서 등록'}</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
