export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const greetings = [
  "Welcome, cosmic traveler! ✨ I'm your AI Astrologer. I can read your birth chart, interpret planetary transits, explore relationship compatibility, and offer personalized guidance based on the stars. What would you like to explore today?",
];

const topicResponses: Record<string, string[]> = {
  love: [
    "💕 When it comes to love, the stars reveal fascinating patterns in your chart. Venus, the planet of love and beauty, governs how you express affection and what you seek in a partner.\n\nBased on your sign's current transits, this is a powerful time for romantic connections. The universe is aligning to bring transformative relationship experiences your way.\n\nHere's what the cosmos suggests:\n\n🌟 **Be open to unexpected connections** — love may arrive from an unlikely direction\n🌟 **Express your feelings authentically** — vulnerability attracts genuine love\n🌟 **Trust the timing** — what's meant for you will not pass you by\n\nWould you like me to dive deeper into your specific love compatibility with a particular sign?",
    "💝 Your romantic sector is illuminated beautifully right now! The current Venus transit suggests a period of heightened attraction and deeper emotional connections.\n\nThe Moon's position indicates your emotional needs are particularly strong — honor them. Whether you're in a relationship or seeking one, authenticity is your greatest asset.\n\n**For singles:** The stars suggest keeping your heart open in social settings this week. A meaningful connection is closer than you think.\n\n**For couples:** This transit favors deepening intimacy through honest conversation and shared experiences.\n\nWhat specific aspect of love would you like to explore further?"
  ],
  career: [
    "💼 The professional sector of your chart shows exciting developments! Saturn, the planet of discipline and structure, is working in your favor to build lasting career foundations.\n\nCurrent planetary alignments suggest:\n\n🌟 **Bold career moves are favored** — don't play it safe\n🌟 **Your unique skills are in demand** — showcase them confidently\n🌟 **Financial growth is on the horizon** — invest in your development\n\nJupiter's influence expands your professional network and brings opportunities through connections. A mentor figure may appear who offers invaluable guidance.\n\nThe 10th house in your chart (the house of career and public standing) is receiving beneficial aspects, suggesting recognition and advancement are likely.\n\nWould you like specific career timing advice based on upcoming transits?",
    "📊 Your career stars are absolutely shining! Mars in your professional sector brings drive, ambition, and the courage to pursue what you truly want.\n\nHere's what the cosmos recommends:\n\n1. **This week:** Focus on completing important projects — the stars favor finishing what you started\n2. **This month:** Network intentionally — Jupiter brings opportunities through people\n3. **This quarter:** Consider leveling up your skills — Saturn rewards preparation\n\nYour natural strengths are amplified right now. Trust your instincts in professional decisions — your cosmic blueprint supports bold action.\n\nShall I explore your specific career path based on your birth chart placement?"
  ],
  health: [
    "🧘 The 6th house in astrology governs health, daily routines, and self-care — and right now, the planetary energies are calling for mindful attention to your wellbeing.\n\nBased on current transits:\n\n🌿 **Physical:** Your body is responding well to consistent movement. The Moon's cycle suggests morning exercise is especially beneficial right now.\n\n🧠 **Mental:** Mercury's position enhances mental clarity — use this period for meditation and mindful practices.\n\n💫 **Spiritual:** Neptune's gentle influence invites deeper spiritual practices. Dreams may carry important messages.\n\n**Wellness tip from the stars:** Each zodiac sign rules a body area. Pay special attention to yours and incorporate targeted self-care.\n\nWould you like personalized wellness recommendations based on your specific sign?",
  ],
  money: [
    "💰 Your financial stars are aligning beautifully! The 2nd house (values and possessions) and the 8th house (shared resources and investments) are both receiving favorable planetary aspects.\n\nHere's your cosmic financial forecast:\n\n📈 **Short-term:** An unexpected financial opportunity may present itself within two weeks. Stay alert for offers that align with your skills.\n\n💎 **Mid-term:** Jupiter's transit suggests expansion in your income streams. Consider diversifying or investing in personal development.\n\n🏦 **Long-term:** Saturn builds lasting wealth through discipline. Set up systems now that your future self will thank you for.\n\n**Cosmic money advice:** The universe rewards aligned action. When your financial pursuits match your soul's purpose, abundance flows naturally.\n\nWant me to explore your specific financial tendencies based on your birth chart?",
  ],
  transit: [
    "🪐 Current planetary transits are creating a dynamic cosmic landscape! Here's what's happening in the sky and how it affects you:\n\n**Mercury** is enhancing communication and mental clarity — excellent for important conversations and decision-making.\n\n**Venus** brings harmony to relationships and financial matters — a beautiful time for both love and money.\n\n**Mars** energizes your action sector — motivation and drive are strong. Channel this energy intentionally.\n\n**Jupiter** expands opportunities in education, travel, and philosophical growth — say yes to new experiences.\n\n**Saturn** structures your long-term goals — discipline and patience are rewarded now.\n\nThe interplay between these planets creates windows of opportunity and periods requiring careful navigation. The key is working WITH the cosmic energies rather than against them.\n\nWould you like me to focus on any particular planetary transit and its specific effects on your sign?",
  ],
  retrograde: [
    "🔄 Retrograde periods are often misunderstood — they're not punishments but invitations for review, reflection, and recalibration.\n\n**Mercury Retrograde** (the most famous): Communication, technology, and travel may experience hiccups. But this is actually a GIFT — it forces you to slow down, review contracts, reconnect with old friends, and revise important projects.\n\n**Venus Retrograde:** Revisiting past relationships and reassessing your values. Former partners may reappear. It's a time to ask: 'What do I truly value in love?'\n\n**Mars Retrograde:** Action slows, frustration may build. But this inward-directed energy is perfect for strategy and planning. Rest now, act decisively when Mars goes direct.\n\n**Jupiter/Saturn Retrograde:** Long-term growth and structural changes are reviewed internally. Use this time for inner expansion and restructuring.\n\n💡 **Pro tip:** Retrogrades are 'RE' periods — review, revisit, reconnect, reconsider, rest, and renew.\n\nWant to know which planets are currently retrograde and how they specifically affect your chart?",
  ],
  spiritual: [
    "🔮 Your spiritual journey is deeply connected to your cosmic blueprint. The 12th house in your chart — the house of the unconscious, spirituality, and hidden wisdom — holds keys to your soul's purpose.\n\nBased on your astrological profile, here are spiritual practices that resonate with your energy:\n\n✨ **Meditation:** Your sign benefits most from guided visualizations that connect you to cosmic consciousness.\n\n🌙 **Moon rituals:** Working with the lunar cycle amplifies your natural intuition. New Moons for setting intentions, Full Moons for release.\n\n📿 **Crystal work:** Each zodiac sign has resonant crystals that amplify your natural gifts and protect your energy.\n\n🕯️ **Journaling:** Your subconscious communicates through writing. Free-write after meditation to capture cosmic downloads.\n\nNeptune, the planet of spirituality and transcendence, is sending powerful energy your way. This is a period of spiritual awakening and deepened intuitive abilities.\n\nWould you like me to suggest specific spiritual practices aligned with your birth chart?",
  ],
  default: [
    "✨ That's a wonderful question! Let me consult the cosmic energies for guidance.\n\nThe current planetary alignments suggest this is a time of significant personal growth and transformation for you. The universe is supporting your evolution in ways that may not be immediately visible but are profoundly impactful.\n\nHere's what the stars reveal:\n\n🌟 Trust the process — you're exactly where you need to be on your cosmic journey\n🌟 Pay attention to recurring themes and synchronicities — they're messages from the universe\n🌟 Your intuition is your most powerful guide right now\n\nThe key planetary influences on your situation involve a beautiful dance between expansion (Jupiter) and structure (Saturn), growth and discipline, dreaming and building.\n\nWould you like me to explore this further? I can look at specific areas like love, career, health, spiritual growth, or planetary transits. Just let me know what resonates most! 🌙",
    "🌌 The cosmos has much to share about this topic! Let me tune into the celestial energies.\n\nRight now, we're in a powerful cosmic window where personal truths are being revealed and authentic paths are being illuminated. The planetary landscape supports honest self-reflection and bold forward movement.\n\nThree key cosmic messages for you right now:\n\n1️⃣ **Alignment is everything** — when your actions match your soul's purpose, the universe conspires in your favor\n2️⃣ **Patience is not passive** — it's an active trust in divine timing\n3️⃣ **Your energy is magnetic** — what you focus on, you attract\n\nI'm here to help you navigate any aspect of your cosmic journey. Whether it's relationships, career direction, spiritual growth, or understanding your birth chart, the stars have wisdom to offer.\n\nWhat specific area would you like to explore deeper? 🔮"
  ]
};

function getTopicFromMessage(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('love') || lower.includes('relationship') || lower.includes('partner') || lower.includes('dating') || lower.includes('romance') || lower.includes('soulmate') || lower.includes('marriage')) return 'love';
  if (lower.includes('career') || lower.includes('job') || lower.includes('work') || lower.includes('profession') || lower.includes('business') || lower.includes('promotion')) return 'career';
  if (lower.includes('health') || lower.includes('wellness') || lower.includes('fitness') || lower.includes('body') || lower.includes('energy') || lower.includes('stress')) return 'health';
  if (lower.includes('money') || lower.includes('finance') || lower.includes('wealth') || lower.includes('income') || lower.includes('invest') || lower.includes('abundance')) return 'money';
  if (lower.includes('transit') || lower.includes('planet') || lower.includes('alignment') || lower.includes('aspect') || lower.includes('house')) return 'transit';
  if (lower.includes('retrograde') || lower.includes('mercury') || lower.includes('backward')) return 'retrograde';
  if (lower.includes('spiritual') || lower.includes('soul') || lower.includes('meditation') || lower.includes('intuition') || lower.includes('psychic') || lower.includes('dream') || lower.includes('crystal')) return 'spiritual';
  return 'default';
}

export function getGreeting(): string {
  return greetings[Math.floor(Math.random() * greetings.length)];
}

export function generateResponse(message: string): string {
  const topic = getTopicFromMessage(message);
  const responses = topicResponses[topic] || topicResponses.default;
  return responses[Math.floor(Math.random() * responses.length)];
}

export function createMessage(role: 'user' | 'assistant', content: string): ChatMessage {
  return {
    id: Math.random().toString(36).substr(2, 9),
    role,
    content,
    timestamp: new Date(),
  };
}
