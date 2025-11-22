// Типы для психологических фишек и мотивационных техник

export interface MotivationTechnique {
  id: string;
  name: string;
  description: string;
  category: 'intrinsic' | 'extrinsic' | 'social' | 'achievement' | 'avoidance';
  difficulty: 'easy' | 'medium' | 'hard';
  effectiveness: number; // 0-1
  timeRequired: number; // minutes
  prerequisites: string[];
  steps: TechniqueStep[];
  examples: string[];
  scientificBasis: string;
  whenToUse: string[];
  contraindications: string[];
}

export interface TechniqueStep {
  id: string;
  title: string;
  description: string;
  duration: number; // minutes
  materials?: string[];
  instructions: string[];
  tips: string[];
}

export interface PsychologicalProfile {
  userId: string;
  motivationStyle: 'achievement' | 'power' | 'affiliation' | 'autonomy' | 'competence' | 'relatedness';
  personalityType: 'introvert' | 'extrovert' | 'ambivert';
  learningStyle: 'visual' | 'auditory' | 'kinesthetic' | 'reading';
  stressLevel: 'low' | 'medium' | 'high';
  energyLevel: 'low' | 'medium' | 'high';
  preferredTime: 'morning' | 'afternoon' | 'evening' | 'night';
  socialPreference: 'individual' | 'group' | 'mixed';
  feedbackStyle: 'direct' | 'gentle' | 'detailed' | 'brief';
  goalOrientation: 'performance' | 'mastery' | 'avoidance';
  riskTolerance: 'low' | 'medium' | 'high';
  changeReadiness: 'precontemplation' | 'contemplation' | 'preparation' | 'action' | 'maintenance';
  barriers: string[];
  strengths: string[];
  triggers: string[];
  rewards: string[];
}

export interface MindfulnessExercise {
  id: string;
  name: string;
  description: string;
  type: 'breathing' | 'body_scan' | 'visualization' | 'meditation' | 'movement';
  duration: number; // minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  benefits: string[];
  instructions: string[];
  audioUrl?: string;
  videoUrl?: string;
  prerequisites: string[];
  contraindications: string[];
}

export interface Affirmation {
  id: string;
  text: string;
  category: 'self_worth' | 'capability' | 'motivation' | 'healing' | 'success' | 'gratitude';
  intensity: 'gentle' | 'moderate' | 'strong';
  personalization: {
    variables: string[];
    template: string;
  };
  effectiveness: number;
  usage: {
    frequency: 'daily' | 'weekly' | 'as_needed';
    bestTime: 'morning' | 'evening' | 'anytime';
    duration: number; // days
  };
}

export interface HabitFormationStrategy {
  id: string;
  name: string;
  description: string;
  basedOn: 'behavioral_psychology' | 'neuroscience' | 'positive_psychology' | 'cognitive_behavioral';
  techniques: string[];
  implementation: {
    phase1: string[];
    phase2: string[];
    phase3: string[];
    maintenance: string[];
  };
  timeline: {
    week1: string[];
    week2: string[];
    week3: string[];
    week4: string[];
  };
  successRate: number;
  requirements: string[];
  benefits: string[];
  challenges: string[];
}

export interface StressManagement {
  id: string;
  technique: string;
  category: 'breathing' | 'relaxation' | 'cognitive' | 'physical' | 'social';
  trigger: string;
  response: string;
  duration: number; // minutes
  effectiveness: number;
  instructions: string[];
  whenToUse: string[];
  frequency: 'daily' | 'weekly' | 'as_needed';
}

export interface GoalSettingFramework {
  id: string;
  name: string;
  description: string;
  framework: 'SMART' | 'WOOP' | 'OKR' | 'GROW' | 'CLEAR';
  steps: {
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    step5?: string;
  };
  questions: string[];
  templates: string[];
  examples: string[];
  benefits: string[];
  limitations: string[];
}

export interface PsychologyState {
  profile: PsychologicalProfile | null;
  techniques: MotivationTechnique[];
  exercises: MindfulnessExercise[];
  affirmations: Affirmation[];
  strategies: HabitFormationStrategy[];
  stressManagement: StressManagement[];
  goalFrameworks: GoalSettingFramework[];
  currentTechnique: MotivationTechnique | null;
  activeExercise: MindfulnessExercise | null;
  dailyAffirmation: Affirmation | null;
  progress: {
    techniquesUsed: string[];
    exercisesCompleted: string[];
    affirmationsRead: string[];
    strategiesApplied: string[];
  };
  recommendations: {
    techniques: MotivationTechnique[];
    exercises: MindfulnessExercise[];
    affirmations: Affirmation[];
    strategies: HabitFormationStrategy[];
  };
  isLoading: boolean;
  error: string | null;
}

export interface PsychologyContextType {
  state: PsychologyState;
  loadProfile: () => Promise<void>;
  updateProfile: (profile: Partial<PsychologicalProfile>) => void;
  getRecommendations: () => Promise<void>;
  startTechnique: (techniqueId: string) => void;
  completeExercise: (exerciseId: string) => void;
  readAffirmation: (affirmationId: string) => void;
  applyStrategy: (strategyId: string) => void;
  getPersonalizedContent: (type: string) => any[];
  trackProgress: (activity: string, data: any) => void;
  getInsights: () => Promise<any[]>;
}
