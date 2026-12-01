import { useCallback, useEffect, useRef, useState } from 'react';
import { ChatWorkspace } from './components/ChatWorkspace';
import { EndingScreen } from './components/EndingScreen';
import { EvidenceModal } from './components/EvidenceModal';
import { TitleScreen } from './components/TitleScreen';
import { STORY_NODES } from './data/story';
import {
  ChannelId,
  ChatMessage,
  ChoiceLogEntry,
  ClueId,
  EndingId,
  EvidenceMode,
  GamePhase,
  StoryChoice,
} from './types/game';
import { soundEngine } from './utils/sound';

const STORAGE_KEY = 'shadow_group_chat_save_v2';

interface SavedSession {
  phase: GamePhase;
  currentNodeId: string;
  activeChannel: ChannelId;
  messages: ChatMessage[];
  unreadCounts: Record<ChannelId, number>;
  ethics: number;
  trust: number;
  collectedClues: ClueId[];
  choiceLog: ChoiceLogEntry[];
  gotPhished: boolean;
  endingId: EndingId | null;
}

const INITIAL_UNREAD: Record<ChannelId, number> = {
  group: 0,
  seoyeon: 0,
  minho: 0,
  jihoon: 0,
  yuna: 0,
  teacher: 0,
};

function clampScore(value: number): number {
  return Math.max(0, Math.min(100, value));
}

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [currentNodeId, setCurrentNodeId] = useState<string>('n1_intro');
  const [activeChannel, setActiveChannel] = useState<ChannelId>('group');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [unreadCounts, setUnreadCounts] = useState<Record<ChannelId, number>>(INITIAL_UNREAD);
  const [ethics, setEthics] = useState<number>(60);
  const [trust, setTrust] = useState<number>(60);
  const [collectedClues, setCollectedClues] = useState<ClueId[]>([]);
  const [choiceLog, setChoiceLog] = useState<ChoiceLogEntry[]>([]);
  const [gotPhished, setGotPhished] = useState<boolean>(false);
  const [endingId, setEndingId] = useState<EndingId | null>(null);

  const [isDeliveringMessages, setIsDeliveringMessages] = useState<boolean>(false);
  const [evidenceModal, setEvidenceModal] = useState<EvidenceMode | null>(null);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);
  const [hasSavedSession, setHasSavedSession] = useState<boolean>(false);

  const activeTimersRef = useRef<number[]>([]);
  const pendingNodeRef = useRef<{ nodeId: string; deliveredCount: number }>({
    nodeId: '',
    deliveredCount: 0,
  });
  const activeChannelRef = useRef<ChannelId>(activeChannel);
  activeChannelRef.current = activeChannel;

  const clearScheduledTimers = useCallback(() => {
    activeTimersRef.current.forEach((id) => window.clearTimeout(id));
    activeTimersRef.current = [];
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedSession;
        if (parsed && parsed.phase === 'PLAYING' && parsed.messages?.length > 0) {
          setHasSavedSession(true);
        }
      }
    } catch {
      // Ignore invalid localStorage
    }
    return () => clearScheduledTimers();
  }, [clearScheduledTimers]);

  useEffect(() => {
    if (phase === 'PLAYING') {
      const payload: SavedSession = {
        phase,
        currentNodeId,
        activeChannel,
        messages,
        unreadCounts,
        ethics,
        trust,
        collectedClues,
        choiceLog,
        gotPhished,
        endingId,
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        setHasSavedSession(true);
      } catch {
        // Ignore storage quota issues
      }
    } else if (phase === 'GAME_OVER') {
      try {
        localStorage.removeItem(STORAGE_KEY);
        setHasSavedSession(false);
      } catch {
        // Ignore
      }
    }
  }, [
    phase,
    currentNodeId,
    activeChannel,
    messages,
    unreadCounts,
    ethics,
    trust,
    collectedClues,
    choiceLog,
    gotPhished,
    endingId,
  ]);

  const deliverNodeMessages = useCallback(
    (nodeId: string) => {
      clearScheduledTimers();
      const node = STORY_NODES[nodeId];
      if (!node) return;

      setCurrentNodeId(nodeId);
      setActiveChannel(node.focusChannel);
      setUnreadCounts((prev) => ({ ...prev, [node.focusChannel]: 0 }));
      pendingNodeRef.current = { nodeId, deliveredCount: 0 };

      if (node.messages.length === 0) {
        setIsDeliveringMessages(false);
        return;
      }

      setIsDeliveringMessages(true);
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const stepDelay = reducedMotion ? 30 : 380;

      node.messages.forEach((msgTemplate, index) => {
        const timerId = window.setTimeout(() => {
          const newMsg: ChatMessage = {
            ...msgTemplate,
            id: `${nodeId}-${index}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          };
          pendingNodeRef.current.deliveredCount = index + 1;
          setMessages((prev) => [...prev, newMsg]);

          if (msgTemplate.channelId !== activeChannelRef.current) {
            setUnreadCounts((prev) => ({
              ...prev,
              [msgTemplate.channelId]: (prev[msgTemplate.channelId] || 0) + 1,
            }));
          }

          if (msgTemplate.senderId !== 'player') {
            soundEngine.playMessagePing();
          }

          if (index === node.messages.length - 1) {
            setIsDeliveringMessages(false);
          }
        }, index * stepDelay + 120);

        activeTimersRef.current.push(timerId);
      });
    },
    [clearScheduledTimers]
  );

  const handleSkipDelivery = useCallback(() => {
    clearScheduledTimers();
    const { nodeId, deliveredCount } = pendingNodeRef.current;
    const node = STORY_NODES[nodeId];
    if (!node) {
      setIsDeliveringMessages(false);
      return;
    }

    const remaining = node.messages.slice(deliveredCount);
    if (remaining.length > 0) {
      const addedMsgs: ChatMessage[] = remaining.map((msgTemplate, offset) => ({
        ...msgTemplate,
        id: `${nodeId}-${deliveredCount + offset}-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 6)}`,
      }));
      setMessages((prev) => [...prev, ...addedMsgs]);

      const unreadAdditions: Partial<Record<ChannelId, number>> = {};
      remaining.forEach((m) => {
        if (m.channelId !== activeChannelRef.current) {
          unreadAdditions[m.channelId] = (unreadAdditions[m.channelId] || 0) + 1;
        }
      });
      if (Object.keys(unreadAdditions).length > 0) {
        setUnreadCounts((prev) => {
          const next = { ...prev };
          (Object.keys(unreadAdditions) as ChannelId[]).forEach((cid) => {
            next[cid] = (next[cid] || 0) + (unreadAdditions[cid] || 0);
          });
          return next;
        });
      }
      pendingNodeRef.current.deliveredCount = node.messages.length;
    }

    setIsDeliveringMessages(false);
    soundEngine.playChoiceClick();
  }, [clearScheduledTimers]);

  const handleStartNew = useCallback(() => {
    clearScheduledTimers();
    soundEngine.playChoiceClick();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setHasSavedSession(false);
    setMessages([]);
    setUnreadCounts(INITIAL_UNREAD);
    setEthics(60);
    setTrust(60);
    setCollectedClues([]);
    setChoiceLog([]);
    setGotPhished(false);
    setEndingId(null);
    setEvidenceModal(null);
    setPhase('PLAYING');
    deliverNodeMessages('n1_intro');
  }, [clearScheduledTimers, deliverNodeMessages]);

  const handleResume = useCallback(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as SavedSession;
      clearScheduledTimers();
      setCurrentNodeId(saved.currentNodeId);
      setActiveChannel(saved.activeChannel);
      setMessages(saved.messages);
      setUnreadCounts({ ...INITIAL_UNREAD, ...saved.unreadCounts });
      setEthics(saved.ethics);
      setTrust(saved.trust);
      setCollectedClues(saved.collectedClues);
      setChoiceLog(saved.choiceLog);
      setGotPhished(saved.gotPhished);
      setEndingId(saved.endingId);
      setIsDeliveringMessages(false);
      setPhase('PLAYING');
      soundEngine.playChoiceClick();
    } catch {
      handleStartNew();
    }
  }, [clearScheduledTimers, handleStartNew]);

  const handleSelectChannel = useCallback((channelId: ChannelId) => {
    setActiveChannel(channelId);
    setUnreadCounts((prev) => ({ ...prev, [channelId]: 0 }));
    soundEngine.playChoiceClick();
  }, []);

  const handleUnlockClue = useCallback((clueId: ClueId) => {
    setCollectedClues((prev) => {
      if (prev.includes(clueId)) return prev;
      soundEngine.playClueUnlocked();
      return [...prev, clueId];
    });
  }, []);

  const handleSelectChoice = useCallback(
    (choice: StoryChoice) => {
      if (isDeliveringMessages) return;
      if (choice.requiresClue && !collectedClues.includes(choice.requiresClue)) return;

      const currentNode = STORY_NODES[currentNodeId];
      if (!currentNode) return;

      if (choice.markPhished) {
        soundEngine.playWarning();
      } else {
        soundEngine.playChoiceClick();
      }

      if (choice.playerReplyText) {
        const replyChannel = choice.playerReplyChannel || currentNode.focusChannel;
        const replyMsg: ChatMessage = {
          id: `player-${currentNodeId}-${Date.now()}`,
          channelId: replyChannel,
          senderId: 'player',
          senderName: '나',
          text: choice.playerReplyText,
          timestamp: '방금',
        };
        setMessages((prev) => [...prev, replyMsg]);
      }

      const nextEthics = clampScore(ethics + choice.ethicsDelta);
      const nextTrust = clampScore(trust + choice.trustDelta);
      const nextGotPhished = gotPhished || Boolean(choice.markPhished);

      let nextClues = collectedClues;
      if (choice.unlockClue && !collectedClues.includes(choice.unlockClue)) {
        nextClues = [...collectedClues, choice.unlockClue];
        soundEngine.playClueUnlocked();
      }

      setEthics(nextEthics);
      setTrust(nextTrust);
      setGotPhished(nextGotPhished);
      setCollectedClues(nextClues);

      if (
        choice.ethicsDelta !== 0 ||
        choice.trustDelta !== 0 ||
        choice.endingId ||
        choice.resolveEnding
      ) {
        setChoiceLog((prev) => [
          ...prev,
          {
            nodeId: currentNode.id,
            chapterTitle: currentNode.chapterTitle,
            choiceLabel: choice.label,
            ethicsDelta: choice.ethicsDelta,
            trustDelta: choice.trustDelta,
          },
        ]);
      }

      if (choice.resolveEnding) {
        const resolved = choice.resolveEnding({
          ethics: nextEthics,
          trust: nextTrust,
          clues: nextClues,
          gotPhished: nextGotPhished,
        });
        setEndingId(resolved);
        setPhase('GAME_OVER');
        return;
      }

      if (choice.endingId) {
        setEndingId(choice.endingId);
        setPhase('GAME_OVER');
        return;
      }

      if (choice.nextNodeId) {
        deliverNodeMessages(choice.nextNodeId);
      }
    },
    [
      isDeliveringMessages,
      currentNodeId,
      ethics,
      trust,
      gotPhished,
      collectedClues,
      deliverNodeMessages,
    ]
  );

  const handleToggleSound = useCallback(() => {
    setSoundMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  }, []);

  if (phase === 'TITLE_MENU') {
    return (
      <TitleScreen
        hasSavedSession={hasSavedSession}
        onStartNew={handleStartNew}
        onResume={hasSavedSession ? handleResume : undefined}
      />
    );
  }

  if (phase === 'GAME_OVER' && endingId) {
    return (
      <EndingScreen
        endingId={endingId}
        ethics={ethics}
        trust={trust}
        collectedClues={collectedClues}
        choiceLog={choiceLog}
        gotPhished={gotPhished}
        onRestart={handleStartNew}
      />
    );
  }

  const activeNode = STORY_NODES[currentNodeId] || STORY_NODES.n1_intro;

  return (
    <>
      <ChatWorkspace
        currentNode={activeNode}
        messages={messages}
        activeChannel={activeChannel}
        unreadCounts={unreadCounts}
        ethics={ethics}
        trust={trust}
        collectedClues={collectedClues}
        isDeliveringMessages={isDeliveringMessages}
        soundMuted={soundMuted}
        onSelectChannel={handleSelectChannel}
        onSelectChoice={handleSelectChoice}
        onOpenEvidence={(mode) => setEvidenceModal(mode)}
        onSkipDelivery={handleSkipDelivery}
        onToggleSound={handleToggleSound}
        onRestart={handleStartNew}
      />

      <EvidenceModal
        mode={evidenceModal}
        collectedClues={collectedClues}
        onClose={() => setEvidenceModal(null)}
        onUnlockClue={handleUnlockClue}
      />
    </>
  );
}
