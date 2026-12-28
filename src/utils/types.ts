// type Content = {
//   content: string;
//   complete: boolean;
// };

interface MilestoneData {
  name: string;
  description: string;
  deliverables: string[];
}

export interface QuestData {
  id: number;
  quest_name: string;
  quest_category: string;
  quest_rank: string;
  quest_description: string;
  quest_skill: string[];
  quest_complexity: string;
  quest_milestone: MilestoneData[];
  quest_deliverables: string[];
  quest_reward: number;
  profile_name: string;
  profile_id: string;
  status: "accepted" | "open" | "failed" | "completed";
  deadline: Date;
}

export type QuestCreate = Omit<QuestData, "id">;

export type adventurers = {
  id: string;
  supabase_user_id: string;
  full_name: string;
  job: string;
  skills: string[];
  rank: string;
  xp: number;
};

type milestone_content = {
  name: string;
  description: string;
  deliverables: string[];
};

export interface ProposalProps {
  title: string;
  category: string;
  description: string;
  required_skills: string[];
  experience_level: string;
  complexity: string;
  milestones: milestone_content[];
  deliverables: string[];
  price: string;
  rank: string;
}

export interface QuestModalProps {
  token: string;
  isOpen: boolean;
  onClose: () => void;
  questData: QuestData | null;
}

export interface Ranking {
  name: string;
  rank: string;
  job: string;
  skills: string[];
  contract: number;
  exp: number;
}

export interface RankingProps {
  token: string;
  data: adventurers | null;
  isOpen: boolean;
  onClose: () => void;
}

export interface AddQuestProps {
  isOpen: boolean;
  onClose: () => void;
  onQuestCreated: (proposal: ProposalProps) => void;
}

export interface LoadingProps {
  isOpen: boolean;
}

export interface PaymentData {
  reference_id: string;
  status: "success" | "failed";
  type: "fee" | "reward";
  note: string;
  user_id: string;
}

export interface NotificationData {
  id: number;
  user_id: string;
  message: string;
  read: boolean;
  action: "read" | "write";
  mode: "payment" | "refund" | "repost" | "info" | "delivery";
  link: string | null;
  created_at: Date;
}

export interface NotificationCreate {
  user_id?: string;
  message: string;
  read: boolean;
  action: "read" | "write";
  mode: "payment" | "refund" | "repost" | "info" | "delivery";
  link?: string;
}

export type UserInfoUpdate = {
  full_name?: string;
  email?: string;
  skills?: string[];
};

export type UpdateQuest = {
  quest_id: number;
  status: string;
  reward: number;
};

export interface Contract {
  id: number;
  quest_id: number;
  adventurer_id: string;
  status: "complete" | "failed" | "pending";
  reward: number;
  quest: QuestData;
}

export interface ContractCount {
  id: number;
  quest_id: number;
  adventurer_id: string;
  status: string;
  reward: number;
}

export type SaveData = {
  contract_id: number;
  milestone_length: number;
  count: number[];
};

export interface DeliveryModalProps {
  token: string;
  id: string;
  user_id: string;
  reward: number;
  isOpen: boolean;
  onClose: () => void;
}
