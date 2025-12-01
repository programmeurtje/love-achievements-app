export const LOVE_LANGUAGES = {
  WORDS: {
    id: "words",
    name: "Words of Affirmation",
    icon: "💬",
    color: "#FF6B9D",
    gradient: ["#FF6B9D", "#FFA8C5"],
  },
  QUALITY_TIME: {
    id: "quality_time",
    name: "Quality Time",
    icon: "⏰",
    color: "#4ECDC4",
    gradient: ["#4ECDC4", "#7FE5DE"],
  },
  GIFTS: {
    id: "gifts",
    name: "Gifts",
    icon: "🎁",
    color: "#FFD93D",
    gradient: ["#FFD93D", "#FFE66D"],
  },
  ACTS_OF_SERVICE: {
    id: "acts_of_service",
    name: "Acts of Service",
    icon: "🤝",
    color: "#A8E6CF",
    gradient: ["#A8E6CF", "#C8F2E0"],
  },
  PHYSICAL_TOUCH: {
    id: "physical_touch",
    name: "Physical Touch",
    icon: "❤️",
    color: "#B4A7D6",
    gradient: ["#B4A7D6", "#D4C9E8"],
  },
};

export const INITIAL_ACHIEVEMENT = {
  id: "initial",
  title: "Ask your wife how you can love her best",
  description: "Have a conversation about what makes her feel most loved",
  category: LOVE_LANGUAGES.WORDS.id,
  points: 50,
  isInitial: true,
};
