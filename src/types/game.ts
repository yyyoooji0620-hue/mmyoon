export type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

export type ChannelId = 'group' | 'seoyeon' | 'minho' | 'jihoon' | 'yuna' | 'teacher';

export type SenderId = 'player' | 'seoyeon' | 'minho' | 'jihoon' | 'yuna' | 'teacher' | 'system';

export type ClueId =
  | 'clue_exif'
  | 'clue_phishing'
  | 'clue_alibi'
  | 'clue_chat_forge'
  | 'clue_witness'
  | 'clue_voice'
  | 'clue_origin';

export type EvidenceMode = 'photo' | 'url' | 'chatlog' | 'audio';

export type EndingId =
  | 'ending_guardian'
  | 'ending_partial'
  | 'ending_retaliation'
  | 'ending_coverup'
  | 'ending_bystander';

export interface ChannelMeta {
  id: ChannelId;
  name: string;
  subtitle: string;
  memberCount?: number;
  avatarSrc?: string;
  accentColor?: string;
}

export interface Attachment {
  type: EvidenceMode;
  title: string;
  imageSrc?: string;
  url?: string;
  caption?: string;
}

export interface ChatMessage {
  id: string;
  channelId: ChannelId;
  senderId: SenderId;
  senderName: string;
  text: string;
  timestamp: string;
  attachment?: Attachment;
}

export interface StoryChoice {
  id: string;
  label: string;
  hint?: string;
  playerReplyChannel?: ChannelId;
  playerReplyText?: string;
  ethicsDelta: number;
  trustDelta: number;
  unlockClue?: ClueId;
  requiresClue?: ClueId;
  markPhished?: boolean;
  nextNodeId?: string;
  endingId?: EndingId;
  /** Optional dynamic ending resolver based on game state */
  resolveEnding?: (ctx: {
    ethics: number;
    trust: number;
    clues: ClueId[];
    gotPhished: boolean;
  }) => EndingId;
}

export interface StoryNode {
  id: string;
  chapter: number;
  chapterTitle: string;
  focusChannel: ChannelId;
  messages: Omit<ChatMessage, 'id'>[];
  choices: StoryChoice[];
}

export interface ClueDefinition {
  id: ClueId;
  title: string;
  category: string;
  summary: string;
  detail: string;
  inspectableType?: EvidenceMode;
}

export interface ChoiceLogEntry {
  nodeId: string;
  chapterTitle: string;
  choiceLabel: string;
  ethicsDelta: number;
  trustDelta: number;
}

export interface EndingDefinition {
  id: EndingId;
  code: string;
  title: string;
  subtitle: string;
  tone: 'positive' | 'warning' | 'negative';
  epilogue: string[];
  ethicalFeedback: string;
}
