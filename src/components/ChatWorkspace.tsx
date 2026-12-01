import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  AudioWaveform,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FastForward,
  FolderSearch,
  Lock,
  MessageCircle,
  MessageSquareWarning,
  RotateCcw,
  ScanSearch,
  ShieldAlert,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CHANNELS, CLUES } from '../data/story';
import {
  ChannelId,
  ChatMessage,
  ClueId,
  EvidenceMode,
  StoryChoice,
  StoryNode,
} from '../types/game';
import { Avatar } from './Avatar';

interface ChatWorkspaceProps {
  currentNode: StoryNode;
  messages: ChatMessage[];
  activeChannel: ChannelId;
  unreadCounts: Record<ChannelId, number>;
  ethics: number;
  trust: number;
  collectedClues: ClueId[];
  isDeliveringMessages: boolean;
  soundMuted: boolean;
  onSelectChannel: (channelId: ChannelId) => void;
  onSelectChoice: (choice: StoryChoice) => void;
  onOpenEvidence: (mode: EvidenceMode) => void;
  onSkipDelivery: () => void;
  onToggleSound: () => void;
  onRestart: () => void;
}

const CHANNEL_ORDER: ChannelId[] = ['group', 'seoyeon', 'minho', 'jihoon', 'yuna', 'teacher'];

export function ChatWorkspace({
  currentNode,
  messages,
  activeChannel,
  unreadCounts,
  ethics,
  trust,
  collectedClues,
  isDeliveringMessages,
  soundMuted,
  onSelectChannel,
  onSelectChoice,
  onOpenEvidence,
  onSkipDelivery,
  onToggleSound,
  onRestart,
}: ChatWorkspaceProps) {
  const [mobilePanel, setMobilePanel] = useState<'none' | 'channels' | 'dossier'>('none');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  const channelMessages = messages.filter((m) => m.channelId === activeChannel);
  const activeChannelMeta = CHANNELS[activeChannel];
  const allClueIds = Object.keys(CLUES) as ClueId[];

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [channelMessages.length, activeChannel, isDeliveringMessages]);

  const getLastMessagePreview = (channelId: ChannelId): string => {
    const list = messages.filter((m) => m.channelId === channelId);
    if (list.length === 0) return '아직 대화가 없습니다';
    const last = list[list.length - 1];
    return last.text;
  };

  const getLastTimestamp = (channelId: ChannelId): string => {
    const list = messages.filter((m) => m.channelId === channelId);
    if (list.length === 0) return '';
    return list[list.length - 1].timestamp;
  };

  const ethicsLabel = ethics >= 75 ? '우수' : ethics >= 50 ? '보통' : '주의';
  const trustLabel = trust >= 70 ? '높음' : trust >= 45 ? '보통' : '낮음';

  const getSenderAvatar = (senderId: ChatMessage['senderId']): string | undefined => {
    if (senderId === 'seoyeon') return CHANNELS.seoyeon.avatarSrc;
    if (senderId === 'minho') return CHANNELS.minho.avatarSrc;
    if (senderId === 'jihoon') return CHANNELS.jihoon.avatarSrc;
    return undefined;
  };

  const getSenderAccentColor = (senderId: ChatMessage['senderId']): string | undefined => {
    if (senderId === 'yuna') return CHANNELS.yuna.accentColor;
    if (senderId === 'teacher') return CHANNELS.teacher.accentColor;
    return undefined;
  };

  const renderChannelList = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between">
        <div className="text-xs font-semibold text-slate-400">
          대화 채널 · {CHANNEL_ORDER.length}개
        </div>
        <span className="text-[11px] font-mono tabular-nums text-slate-500">
          Ch.{currentNode.chapter}/7
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {CHANNEL_ORDER.map((id) => {
          const meta = CHANNELS[id];
          const isActive = activeChannel === id;
          const unread = unreadCounts[id] || 0;
          const preview = getLastMessagePreview(id);
          const time = getLastTimestamp(id);
          const needsAttentionHere =
            !isDeliveringMessages && currentNode.focusChannel === id && activeChannel !== id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                onSelectChannel(id);
                setMobilePanel('none');
              }}
              className={`w-full min-h-[60px] text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition-colors ${
                isActive
                  ? 'bg-[#1F2836] border border-white/15'
                  : 'border border-transparent hover:bg-white/[0.04]'
              }`}
            >
              <Avatar
                src={meta.avatarSrc}
                name={meta.name}
                isGroup={id === 'group'}
                accentColor={meta.accentColor}
                size="md"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-100 truncate">
                    {meta.name}
                  </span>
                  {time && (
                    <span className="text-[11px] font-mono tabular-nums text-slate-500 shrink-0">
                      {time}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 mt-0.5">
                  <p className="text-xs text-slate-400 truncate">{preview}</p>
                  {unread > 0 ? (
                    <span className="min-w-5 h-5 px-1.5 rounded-md bg-blue-600 text-white text-[11px] font-mono tabular-nums font-semibold flex items-center justify-center shrink-0">
                      {unread}
                    </span>
                  ) : needsAttentionHere ? (
                    <span className="text-[11px] font-medium text-amber-300 shrink-0">
                      응답 대기
                    </span>
                  ) : null}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderDossier = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <FolderSearch className="w-4 h-4 text-blue-400" />
          <span>사건 수첩 및 지표</span>
        </div>
        <span className="text-xs font-mono tabular-nums text-slate-400">
          단서 {collectedClues.length}/{allClueIds.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        <div className="rounded-xl bg-[#0F141B] border border-white/10 p-4 space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">디지털 윤리 지수</span>
              <span className="font-mono tabular-nums text-slate-200">
                {ethics} / 100 · {ethicsLabel}
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  ethics >= 70 ? 'bg-emerald-500' : ethics >= 45 ? 'bg-amber-500' : 'bg-rose-500'
                }`}
                style={{ width: `${ethics}%` }}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">학급 신뢰도</span>
              <span className="font-mono tabular-nums text-slate-200">
                {trust} / 100 · {trustLabel}
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{ width: `${trust}%` }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-slate-400">확보한 단서 목록</div>
          {allClueIds.map((id) => {
            const clue = CLUES[id];
            const found = collectedClues.includes(id);

            return (
              <div
                key={id}
                className={`rounded-xl border p-3.5 space-y-2 transition-colors ${
                  found
                    ? 'bg-[#1F2836] border-emerald-500/30'
                    : 'bg-[#0F141B] border-white/10'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {found ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    )}
                    <span
                      className={`text-xs font-semibold truncate ${
                        found ? 'text-slate-100' : 'text-slate-400'
                      }`}
                    >
                      {found ? clue.title : `${clue.category} · 미확인 단서`}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {found
                    ? clue.detail
                    : '대화 내용이나 첨부된 사진·링크·캡처·음성을 직접 점검해 단서를 확보하세요.'}
                </p>

                {found && clue.inspectableType && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenEvidence(clue.inspectableType!);
                      setMobilePanel('none');
                    }}
                    className="text-xs font-medium text-blue-400 hover:text-blue-300 flex items-center gap-1 pt-0.5"
                  >
                    <span>분석 화면 다시 보기</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const isOnDecisionChannel = activeChannel === currentNode.focusChannel;

  const getForensicTip = (): string | null => {
    if (currentNode.id === 'n1_intro' && !collectedClues.includes('clue_exif')) {
      return '팁: 위 사진의 [사진 정밀 분석]을 먼저 확인해 볼 수 있습니다';
    }
    if (
      (currentNode.id === 'n1_yuna_after_stop' ||
        currentNode.id === 'n1_yuna_after_dm' ||
        currentNode.id === 'n1_yuna_after_crowd') &&
      !collectedClues.includes('clue_exif')
    ) {
      return '팁: [2-3반 전체 단톡방]의 복도 사진을 정밀 분석하면 특별 선택지가 해금됩니다';
    }
    if (currentNode.id === 'n2_phishing_drop' && !collectedClues.includes('clue_phishing')) {
      return '팁: [링크 안전 검사]로 주소를 먼저 검증하면 전문 대응 선택지가 해금됩니다';
    }
    if (currentNode.id === 'n4_forged_chat' && !collectedClues.includes('clue_chat_forge')) {
      return '팁: 위 캡처 이미지의 [대화 캡처 위변조 분석]을 실행해 모순을 찾아보세요';
    }
    if (currentNode.id === 'n5_deepvoice' && !collectedClues.includes('clue_voice')) {
      return '팁: 위 녹음 파일의 [음성 파일 딥보이스 검증]으로 합성 여부를 확인하세요';
    }
    if (currentNode.id === 'n6_jihoon_confront' && !collectedClues.includes('clue_exif')) {
      return '팁: [2-3반 전체 단톡방]의 첫 사진을 분석해 두면 결정적 추궁이 가능합니다';
    }
    return null;
  };

  const forensicTip = getForensicTip();

  return (
    <div className="h-screen bg-[#0F141B] text-slate-100 flex flex-col overflow-hidden">
      <header className="h-14 shrink-0 px-4 lg:px-6 border-b border-white/10 bg-[#171E28] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-serif text-base font-bold text-white whitespace-nowrap shrink-0">
            단톡방의 그림자
          </span>
          <span className="hidden sm:inline text-slate-600" aria-hidden="true">
            ·
          </span>
          <span className="hidden sm:inline text-xs font-medium text-slate-300 truncate">
            {currentNode.chapterTitle}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              setMobilePanel((prev) => (prev === 'channels' ? 'none' : 'channels'))
            }
            className="lg:hidden min-h-9 px-3 py-1.5 rounded-lg bg-[#0F141B] border border-white/10 text-xs font-medium text-slate-200 flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>대화방</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setMobilePanel((prev) => (prev === 'dossier' ? 'none' : 'dossier'))
            }
            className="xl:hidden min-h-9 px-3 py-1.5 rounded-lg bg-[#0F141B] border border-white/10 text-xs font-medium text-slate-200 flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="tabular-nums">
              수첩 ({collectedClues.length}/{allClueIds.length})
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            className="min-h-9 px-3 py-1.5 rounded-lg bg-[#0F141B] hover:bg-white/5 border border-white/10 text-xs font-medium text-slate-300 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            aria-label={soundMuted ? '소리 켜기' : '소리 끄기'}
          >
            {soundMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-slate-400" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-blue-400" />
            )}
            <span className="hidden md:inline">{soundMuted ? '소리 꺼짐' : '효과음'}</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="min-h-9 px-3 py-1.5 rounded-lg bg-[#0F141B] hover:bg-white/5 border border-white/10 text-xs font-medium text-slate-300 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">처음으로</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex min-h-0 relative">
        <aside className="hidden lg:block w-72 shrink-0 bg-[#171E28] border-r border-white/10">
          {renderChannelList()}
        </aside>

        <main className="flex-1 flex flex-col min-w-0 bg-[#0F141B]">
          <div className="px-5 py-3 border-b border-white/10 bg-[#131922] flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <Avatar
                src={activeChannelMeta.avatarSrc}
                name={activeChannelMeta.name}
                isGroup={activeChannel === 'group'}
                accentColor={activeChannelMeta.accentColor}
                size="sm"
              />
              <div className="min-w-0">
                <h1 className="text-sm font-semibold text-white truncate">
                  {activeChannelMeta.name}
                </h1>
                <p className="text-xs text-slate-400 truncate">{activeChannelMeta.subtitle}</p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3 text-xs text-slate-400 shrink-0 tabular-nums">
              <span>윤리 {ethics}</span>
              <span aria-hidden="true">·</span>
              <span>신뢰 {trust}</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-4">
            {channelMessages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-12">
                <MessageCircle className="w-8 h-8 mb-2 opacity-50" />
                <p className="text-sm">아직 주고받은 메시지가 없습니다.</p>
              </div>
            ) : (
              channelMessages.map((msg) => {
                if (msg.senderId === 'system') {
                  return (
                    <div key={msg.id} className="flex justify-center py-1">
                      <div className="max-w-lg rounded-lg bg-[#171E28] border border-white/10 px-4 py-2 text-center text-xs text-slate-300 leading-relaxed space-y-2.5">
                        <div>
                          <span className="font-semibold text-slate-200 mr-1.5">
                            {msg.senderName}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="ml-1.5">{msg.text}</span>
                        </div>

                        {msg.attachment?.type === 'audio' && (
                          <div className="rounded-xl bg-[#0F141B] border border-white/10 p-3 text-left space-y-2">
                            <div className="flex items-center gap-2 text-xs font-semibold text-rose-300">
                              <AudioWaveform className="w-4 h-4 shrink-0" />
                              <span>{msg.attachment.title}</span>
                            </div>
                            {msg.attachment.caption && (
                              <p className="text-xs text-slate-400 leading-relaxed">
                                {msg.attachment.caption}
                              </p>
                            )}
                            <button
                              type="button"
                              onClick={() => onOpenEvidence('audio')}
                              className="w-full min-h-10 px-3 py-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/30 text-rose-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <AudioWaveform className="w-3.5 h-3.5" />
                              <span>
                                {collectedClues.includes('clue_voice')
                                  ? '음성 파일 딥보이스 검증 완료 (다시 보기)'
                                  : '음성 파일 딥보이스 검증'}
                              </span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }

                const isPlayer = msg.senderId === 'player';

                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3 ${isPlayer ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isPlayer && (
                      <Avatar
                        src={getSenderAvatar(msg.senderId)}
                        name={msg.senderName}
                        accentColor={getSenderAccentColor(msg.senderId)}
                        size="sm"
                      />
                    )}

                    <div
                      className={`max-w-[82%] sm:max-w-[70%] space-y-1 ${
                        isPlayer ? 'items-end flex flex-col' : ''
                      }`}
                    >
                      {!isPlayer && (
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <span className="font-medium text-slate-300">{msg.senderName}</span>
                          <span className="font-mono tabular-nums text-[11px] text-slate-500">
                            {msg.timestamp}
                          </span>
                        </div>
                      )}

                      <div
                        className={`rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-3 ${
                          isPlayer
                            ? 'bg-blue-600 text-white rounded-tr-sm'
                            : 'bg-[#1F2836] border border-white/10 text-slate-100 rounded-tl-sm'
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{msg.text}</p>

                        {msg.attachment?.type === 'photo' && (
                          <div className="rounded-xl bg-[#0F141B] border border-white/10 overflow-hidden space-y-2.5 p-2.5">
                            <div className="rounded-lg overflow-hidden bg-slate-900 aspect-4/3">
                              {!failedImages[msg.id] && msg.attachment.imageSrc ? (
                                <img
                                  src={msg.attachment.imageSrc}
                                  alt={msg.attachment.title}
                                  referrerPolicy="no-referrer"
                                  onError={() =>
                                    setFailedImages((prev) => ({ ...prev, [msg.id]: true }))
                                  }
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                                  {msg.attachment.title}
                                </div>
                              )}
                            </div>
                            <div className="px-1 space-y-2">
                              <div className="text-xs font-medium text-slate-200">
                                {msg.attachment.title}
                              </div>
                              {msg.attachment.caption && (
                                <p className="text-xs text-slate-400 leading-relaxed">
                                  {msg.attachment.caption}
                                </p>
                              )}
                              <button
                                type="button"
                                onClick={() => onOpenEvidence('photo')}
                                className="w-full min-h-10 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                              >
                                <ScanSearch className="w-3.5 h-3.5" />
                                <span>
                                  {collectedClues.includes('clue_exif')
                                    ? '사진 정밀 분석 완료 (다시 보기)'
                                    : '사진 정밀 분석'}
                                </span>
                              </button>
                            </div>
                          </div>
                        )}

                        {msg.attachment?.type === 'url' && (
                          <div className="rounded-xl bg-[#0F141B] border border-white/10 p-3 space-y-2.5">
                            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                              <ShieldAlert className="w-4 h-4 shrink-0" />
                              <span>{msg.attachment.title}</span>
                            </div>
                            <div className="font-mono text-xs text-slate-300 bg-[#171E28] border border-white/10 rounded-lg px-2.5 py-2 break-all">
                              {msg.attachment.url}
                            </div>
                            {msg.attachment.caption && (
                              <p className="text-xs text-slate-400 leading-relaxed">
                                {msg.attachment.caption}
                              </p>
                            )}
                            <button
                              type="button"
                              onClick={() => onOpenEvidence('url')}
                              className="w-full min-h-10 px-3 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 text-amber-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <ShieldAlert className="w-3.5 h-3.5" />
                              <span>
                                {collectedClues.includes('clue_phishing')
                                  ? '링크 안전 검사 완료 (다시 보기)'
                                  : '링크 안전 검사'}
                              </span>
                            </button>
                          </div>
                        )}

                        {msg.attachment?.type === 'chatlog' && (
                          <div className="rounded-xl bg-[#0F141B] border border-white/10 p-3 space-y-2.5">
                            <div className="flex items-center gap-2 text-xs font-semibold text-violet-300">
                              <MessageSquareWarning className="w-4 h-4 shrink-0" />
                              <span>{msg.attachment.title}</span>
                            </div>
                            <div className="rounded-lg bg-[#171E28] border border-white/10 p-2.5 text-xs text-slate-300 space-y-1 font-mono">
                              <div className="text-[11px] text-slate-500">정민호: "아 어차피 지훈이도 몰라..."</div>
                              <div className="text-[11px] text-slate-500">상대방: "응 입조심만 하자"</div>
                            </div>
                            {msg.attachment.caption && (
                              <p className="text-xs text-slate-400 leading-relaxed">
                                {msg.attachment.caption}
                              </p>
                            )}
                            <button
                              type="button"
                              onClick={() => onOpenEvidence('chatlog')}
                              className="w-full min-h-10 px-3 py-2 rounded-lg bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/30 text-violet-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <ScanSearch className="w-3.5 h-3.5" />
                              <span>
                                {collectedClues.includes('clue_chat_forge')
                                  ? '대화 캡처 위변조 분석 완료 (다시 보기)'
                                  : '대화 캡처 위변조 분석'}
                              </span>
                            </button>
                          </div>
                        )}
                      </div>

                      {isPlayer && (
                        <span className="text-[11px] font-mono tabular-nums text-slate-500">
                          {msg.timestamp}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}

            {isDeliveringMessages && isOnDecisionChannel && (
              <div className="flex items-center gap-2 text-xs text-slate-400 pl-12 pt-1">
                <span>상대방이 메시지를 입력하고 있습니다...</span>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          <div className="shrink-0 border-t border-white/10 bg-[#171E28] p-4 sm:px-6 max-h-[42vh] overflow-y-auto">
            {isDeliveringMessages ? (
              <div className="min-h-12 flex items-center justify-between gap-4 max-w-3xl mx-auto">
                <span className="text-xs text-slate-400">
                  새로운 대화가 도착하고 있습니다...
                </span>
                <button
                  type="button"
                  onClick={onSkipDelivery}
                  className="min-h-8 px-3 py-1.5 rounded-lg bg-[#0F141B] hover:bg-white/5 border border-white/10 text-xs font-medium text-slate-300 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <FastForward className="w-3.5 h-3.5" />
                  <span>바로 보기</span>
                </button>
              </div>
            ) : !isOnDecisionChannel ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 max-w-3xl mx-auto">
                <p className="text-xs sm:text-sm text-slate-300">
                  현재{' '}
                  <span className="font-semibold text-white">
                    {CHANNELS[currentNode.focusChannel].name}
                  </span>
                  에 새로운 대화 선택지가 대기 중입니다.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectChannel(currentNode.focusChannel)}
                  className="min-h-10 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>해당 대화방으로 이동</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="space-y-2.5 max-w-3xl mx-auto">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span>나의 대응 선택</span>
                  {forensicTip && <span className="text-amber-300">{forensicTip}</span>}
                </div>
                <div className="space-y-2">
                  {currentNode.choices.map((choice) => {
                    const isLocked =
                      Boolean(choice.requiresClue) &&
                      !collectedClues.includes(choice.requiresClue!);
                    const isDetectiveBonus =
                      Boolean(choice.requiresClue) && !isLocked;

                    return (
                      <button
                        key={choice.id}
                        type="button"
                        disabled={isLocked}
                        onClick={() => onSelectChoice(choice)}
                        className={`w-full min-h-11 text-left px-4 py-3 rounded-xl border transition-colors group ${
                          isLocked
                            ? 'bg-[#0F141B]/60 border-white/5 opacity-60 cursor-not-allowed'
                            : isDetectiveBonus
                              ? 'bg-[#0F141B] hover:bg-[#1F2836] border-emerald-500/40 hover:border-emerald-400/70'
                              : 'bg-[#0F141B] hover:bg-[#1F2836] border-white/10 hover:border-blue-400/40'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          {isLocked && (
                            <Lock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                          )}
                          {isDetectiveBonus && (
                            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          )}
                          <div className="text-sm font-medium text-slate-100 group-hover:text-white leading-snug">
                            {choice.label}
                          </div>
                        </div>
                        {isLocked && choice.requiresClue ? (
                          <div className="mt-1 text-xs text-amber-300/90 pl-6">
                            잠김 · [{CLUES[choice.requiresClue].title}] 단서를 먼저 분석해 확보하세요
                          </div>
                        ) : (
                          choice.hint && (
                            <div
                              className={`mt-1 text-xs text-slate-400 ${
                                isDetectiveBonus ? 'pl-6' : ''
                              }`}
                            >
                              {choice.hint}
                            </div>
                          )
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </main>

        <aside className="hidden xl:block w-80 shrink-0 bg-[#171E28] border-l border-white/10">
          {renderDossier()}
        </aside>

        {mobilePanel !== 'none' && (
          <div className="fixed inset-0 z-40 bg-black/70 flex xl:hidden">
            <div className="w-80 max-w-[85vw] h-full bg-[#171E28] border-r border-white/10 flex flex-col ml-auto">
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">
                  {mobilePanel === 'channels' ? '대화방 목록' : '사건 수첩'}
                </span>
                <button
                  type="button"
                  onClick={() => setMobilePanel('none')}
                  className="min-w-9 min-h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white"
                  aria-label="패널 닫기"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 min-h-0">
                {mobilePanel === 'channels' ? renderChannelList() : renderDossier()}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
