export interface DailyHoroscope {
  sign: string;
  period: 'daily' | 'weekly' | 'monthly';
  general: string;
  love: string;
  career: string;
  health: string;
  luckyNumber: number;
  luckyColor: string;
  mood: string;
  rating: number; // 1-5
  advice: string;
}

const dailyMessages: Record<string, Omit<DailyHoroscope, 'sign' | 'period'>> = {
  Aries: {
    general: "Today brings a surge of creative energy that propels you forward. The stars align to support bold moves and new beginnings. Trust your instincts — they won't lead you astray. An unexpected encounter could open doors you didn't know existed.",
    love: "Venus casts a warm glow on your romantic sector. Single Aries may feel an instant connection with someone new. Couples should plan something spontaneous — surprise your partner with an adventure that reignites the spark.",
    career: "Mars energizes your professional ambitions. A project you've been nursing is ready to launch. Don't wait for permission — take the initiative. Your leadership qualities are particularly strong today, and colleagues look to you for direction.",
    health: "Channel your abundant energy into physical activity. A morning workout sets the tone for the entire day. Pay attention to hydration and don't skip meals in your excitement to conquer the world.",
    luckyNumber: 7,
    luckyColor: "Red",
    mood: "Energized",
    rating: 4,
    advice: "The universe rewards those who act with courage. Take the leap — the net will appear."
  },
  Taurus: {
    general: "A day of sensory pleasures awaits you, Taurus. The moon in your sign enhances your natural magnetism and grounds you in the present moment. Financial matters take a positive turn — an investment or savings plan shows promising growth.",
    love: "Your devotion deepens as meaningful conversations bring you closer to your partner. Singles should look for love in unexpected places — perhaps a bookstore, garden, or cooking class where your natural interests shine.",
    career: "Patience pays off today. A long-term project reaches a significant milestone. Your methodical approach impresses superiors. Consider negotiating for better terms — you have more leverage than you realize.",
    health: "Indulge your senses mindfully. A luxurious bath, a gourmet meal, or a nature walk can restore your equilibrium. Your throat and neck area may need extra care — gentle stretches and warm drinks help.",
    luckyNumber: 6,
    luckyColor: "Emerald Green",
    mood: "Content",
    rating: 4,
    advice: "Slow and steady wins the race. Your persistence is your superpower — trust the process."
  },
  Gemini: {
    general: "Your social calendar buzzes with activity, and your wit is sharper than ever. Multiple opportunities present themselves — the key is choosing wisely rather than spreading yourself too thin. A message or call brings exciting news.",
    love: "Communication is your love language today. Express your feelings with the eloquence only Gemini can muster. A flirtatious exchange could lead somewhere meaningful. Couples benefit from deep, honest conversations about future plans.",
    career: "Your versatility is your greatest asset. You're juggling multiple projects with ease, impressing everyone with your ability to multitask. A networking connection proves more valuable than expected — follow up promptly.",
    health: "Mental stimulation is essential, but so is rest. Give your busy mind a break with meditation or mindful breathing. Your nervous system benefits from calming activities and herbal teas.",
    luckyNumber: 5,
    luckyColor: "Yellow",
    mood: "Excited",
    rating: 5,
    advice: "Your words have power today. Choose them wisely and watch doors open."
  },
  Cancer: {
    general: "The moon, your ruling planet, wraps you in protective energy today. Home and family matters bring joy and satisfaction. Your intuition is remarkably strong — if something feels right, trust that inner knowing without overthinking.",
    love: "Emotional depth defines your romantic interactions. You crave genuine connection over surface-level attraction. A heartfelt gesture from your partner (or a potential partner) moves you deeply. Vulnerability is your strength today.",
    career: "Your empathetic nature makes you the go-to person for team harmony. A colleague seeks your counsel — your advice proves invaluable. Behind-the-scenes work you've done finally gets recognized.",
    health: "Emotional well-being takes priority. Journaling, cooking comfort food, or spending time near water all have healing effects. Your stomach is sensitive — stick to foods that nourish rather than stress your digestive system.",
    luckyNumber: 2,
    luckyColor: "Silver",
    mood: "Nurturing",
    rating: 4,
    advice: "Your sensitivity is not a weakness — it's your greatest gift. Embrace it."
  },
  Leo: {
    general: "The spotlight finds you whether you seek it or not, Leo. Your natural charisma is amplified, making you the center of attention in the best possible way. Creative projects flourish under today's stellar influence. Generosity comes back to you tenfold.",
    love: "Romance takes center stage. Grand gestures and heartfelt declarations set the tone. Your warmth attracts admirers like moths to a flame. Existing relationships benefit from playful energy and shared laughter.",
    career: "Your creative vision is unmatched today. A presentation or pitch goes exceptionally well. Leadership opportunities arise — step into them with the confidence that is uniquely yours. Recognition from authority figures is likely.",
    health: "Your heart — both physical and emotional — needs attention. Cardio exercise paired with activities that bring you joy creates the perfect balance. Don't let pride prevent you from asking for help when needed.",
    luckyNumber: 1,
    luckyColor: "Gold",
    mood: "Radiant",
    rating: 5,
    advice: "Shine without dimming others' light. True royalty lifts everyone around them."
  },
  Virgo: {
    general: "Your analytical mind is in peak form today, Virgo. Details others miss are crystal clear to you. A systematic approach to a lingering problem yields breakthrough results. Organization brings unexpected peace of mind.",
    love: "Love reveals itself in the small things — a thoughtful text, a remembered preference, a helping hand. Your attention to detail makes your partner feel truly seen. Singles attract through genuine kindness and reliability.",
    career: "Precision and thoroughness set you apart. A report or analysis you complete today becomes a reference point for the team. Your practical suggestions save time and resources, earning quiet but lasting respect.",
    health: "Your body responds well to routine today. Stick to your wellness regimen and add a new healthy habit. Digestive health improves with mindful eating. Clean, whole foods are especially beneficial right now.",
    luckyNumber: 5,
    luckyColor: "Forest Green",
    mood: "Focused",
    rating: 4,
    advice: "Perfection is a direction, not a destination. You're already enough."
  },
  Libra: {
    general: "Balance isn't just your goal — it's your superpower today. Diplomatic skills smooth over potential conflicts and bring people together. Beauty in all forms catches your eye, inspiring creative expression. A partnership opportunity deserves serious consideration.",
    love: "Harmony defines your love life today. You and your partner find a beautiful rhythm, moving through the day in sync. Singles attract through charm and genuine interest in others. A coffee date could lead to something deeper.",
    career: "Collaboration yields extraordinary results. Your ability to see multiple perspectives makes you an invaluable mediator. A business partnership or team project aligns perfectly with your skills. Trust your aesthetic judgment in presentations.",
    health: "Inner and outer balance are connected. Yoga, tai chi, or gentle stretching restores equilibrium. Your kidneys and lower back benefit from extra water intake. Surround yourself with beauty — it genuinely heals you.",
    luckyNumber: 6,
    luckyColor: "Rose Pink",
    mood: "Harmonious",
    rating: 4,
    advice: "Finding balance doesn't mean standing still. It means gracefully navigating movement."
  },
  Scorpio: {
    general: "Intensity fuels your day as transformative energy courses through every interaction. Secrets surface — some delightful, others demanding action. Your investigative nature uncovers a hidden truth that changes your perspective. Embrace the transformation happening within.",
    love: "Passion runs deep today. Surface-level connections hold no interest — you crave soul-deep intimacy. A revealing conversation with your partner strengthens your bond exponentially. Singles attract through mysterious magnetism.",
    career: "Your strategic mind sees several moves ahead. A complex problem that baffles others yields to your penetrating analysis. Financial matters take a positive turn — an investigation or research project pays off. Trust your instincts about people.",
    health: "Emotional detox is as important as physical detox today. Release grudges and resentments that weigh you down. Intense exercise helps channel powerful emotions. Your reproductive and eliminatory systems benefit from attention.",
    luckyNumber: 8,
    luckyColor: "Deep Burgundy",
    mood: "Intense",
    rating: 5,
    advice: "Transformation requires letting go. What you release makes room for something better."
  },
  Sagittarius: {
    general: "Adventure calls your name today, Sagittarius. Whether it's a physical journey or an intellectual exploration, your wanderlust is strong. Philosophical discussions illuminate new perspectives. An opportunity related to education or travel presents itself — say yes.",
    love: "Freedom-loving Sagittarius finds romance in shared adventures and philosophical alignment. Someone who matches your enthusiasm for life catches your eye. Couples benefit from planning a trip or learning something new together.",
    career: "Big-picture thinking serves you well. While others get lost in details, you see the grand strategy. International connections or expansion plans gain momentum. Your optimism is contagious and motivates the entire team.",
    health: "Your hips and thighs respond well to exercise today. Hiking, horseback riding, or dancing feeds your adventurous spirit while keeping you fit. Mental health improves through exposure to new ideas and cultures.",
    luckyNumber: 9,
    luckyColor: "Royal Purple",
    mood: "Adventurous",
    rating: 4,
    advice: "The world is your classroom. Every person you meet is a teacher in disguise."
  },
  Capricorn: {
    general: "Ambition and discipline create a powerful combination today. Your long-term goals feel more achievable than ever as concrete steps forward present themselves. Authority figures take notice of your dedication. A structural change in your life proves beneficial.",
    love: "Commitment and loyalty define your romantic energy. You value stability and depth over fleeting excitement. A practical gesture of love — helping with a task, planning for the future — speaks louder than poetry to your heart.",
    career: "Your professional reputation gets a significant boost. Years of hard work converge into a moment of recognition. Financial planning and career strategy align perfectly. A mentor figure offers invaluable guidance — take it seriously.",
    health: "Your bones, joints, and teeth need attention. Calcium-rich foods and weight-bearing exercises strengthen your foundation. Don't neglect rest in your drive to achieve — even the most ambitious mountain goat must stop to sleep.",
    luckyNumber: 4,
    luckyColor: "Charcoal Gray",
    mood: "Determined",
    rating: 4,
    advice: "Success is built one disciplined day at a time. Today is one of those days."
  },
  Aquarius: {
    general: "Innovation strikes like lightning today, Aquarius. Unconventional ideas that seemed too radical suddenly find their moment. Community and friendship bring unexpected joy. A humanitarian cause ignites your passion and connects you with like-minded visionaries.",
    love: "Intellectual connection precedes emotional connection for you today. Someone who challenges your thinking and shares your vision for a better world captures your heart. Couples thrive when they give each other space to be individuals.",
    career: "Technology and innovation are your playground. A breakthrough idea disrupts the status quo in the best way possible. Collaborative projects with diverse teams yield extraordinary results. Don't be afraid to be the voice of change.",
    health: "Your circulation and nervous system benefit from moderate, consistent activity. Group fitness classes or team sports satisfy your social nature while keeping you healthy. Ankle strengthening exercises are particularly important.",
    luckyNumber: 11,
    luckyColor: "Electric Blue",
    mood: "Visionary",
    rating: 5,
    advice: "The future belongs to those who dare to imagine it differently. That's you."
  },
  Pisces: {
    general: "Your spiritual antennae are finely tuned today, Pisces. Dreams carry messages, synchronicities abound, and the boundary between the seen and unseen worlds feels thinner. Creative inspiration flows like water. Trust the visions that come to you.",
    love: "Romantic idealism reaches its peak. You see the best in everyone, and today, that quality attracts genuine love. A soulful connection transcends words. Couples experience moments of telepathic understanding that deepen their bond.",
    career: "Your creative and intuitive gifts find practical application. An artistic project or compassionate initiative gains traction. Work in healing, arts, or spiritual fields is especially favored. Don't undervalue your contributions.",
    health: "Your feet are your foundation — give them extra care. Water-based activities like swimming or hot baths are especially healing. Your sensitivity to substances is heightened — choose clean, natural options in all things.",
    luckyNumber: 7,
    luckyColor: "Sea Green",
    mood: "Dreamy",
    rating: 4,
    advice: "Your imagination is not an escape — it's a preview of what's possible."
  }
};

const weeklyMessages: Record<string, string> = {
  Aries: "This week opens with Mars energizing your communication sector, making you more articulate and persuasive than usual. Midweek brings a financial surprise — stay alert for unexpected income or a lucrative opportunity. The weekend favors reflection and planning. Use quiet moments to map out your next big move. A conversation with an old friend reignites a forgotten passion.",
  Taurus: "Venus graces your sign this week, enhancing your natural charm and attracting abundance. Early in the week, focus on financial planning — the stars support smart investments. By Wednesday, creative projects demand attention. The weekend brings social opportunities — say yes to invitations. A revelation about a relationship shifts your perspective in a positive way.",
  Gemini: "Mercury, your ruling planet, goes direct this week, clearing communication fog. Information you've been waiting for finally arrives by Tuesday. Midweek is perfect for signing contracts or making important decisions. The weekend brings travel opportunities or encounters with people from different backgrounds. Your social butterfly wings are at full span.",
  Cancer: "The Moon's journey through your chart this week highlights home and emotional security. Monday through Wednesday, focus on domestic improvements and family connections. Thursday brings a career opportunity that aligns with your values. The weekend is perfect for self-care and emotional renewal. Trust your gut feelings — they're remarkably accurate.",
  Leo: "The Sun illuminates your creative sector all week, making this a golden period for artistic expression and romance. Early week brings recognition for past efforts. By midweek, a leadership opportunity presents itself — seize it with confidence. The weekend is magical for love and connection. Your warmth attracts exactly the right people.",
  Virgo: "This week rewards your meticulous nature. Monday's planetary alignment favors detailed work and problem-solving. By Wednesday, health improvements you've been working toward show results. Thursday and Friday bring collaborative opportunities. The weekend invites you to step outside your comfort zone — a spontaneous outing leads to a meaningful connection.",
  Libra: "Balance is tested and ultimately strengthened this week. Early days bring partnership discussions that require your diplomatic finesse. Midweek, a financial opportunity emerges through a relationship. Thursday is ideal for artistic pursuits. The weekend finds you hosting or attending social gatherings where important connections are made. Beauty and harmony guide your choices.",
  Scorpio: "Transformation accelerates this week as Pluto activates your personal growth sector. Monday brings an intense but healing conversation. By midweek, a secret comes to light — handle it with grace. Thursday and Friday favor financial planning and investments. The weekend offers deep, meaningful connections. Your power of regeneration is at its peak.",
  Sagittarius: "Jupiter expands your horizons this week in exciting ways. Monday and Tuesday bring educational or travel opportunities. Midweek, a philosophical conversation changes how you see a key relationship. Thursday is perfect for launching new ventures. The weekend invites outdoor adventure and exploration. Your optimism is both your compass and your fuel.",
  Capricorn: "Saturn's influence this week strengthens your resolve and rewards discipline. Early week is ideal for career advancement moves — schedule important meetings. By Wednesday, a structural change at work benefits you. Thursday brings mentorship opportunities. The weekend calls for rest and reflection — even mountain goats need valleys. Your patience creates lasting results.",
  Aquarius: "Innovation and social consciousness guide your week. Monday brings a breakthrough idea that could change your trajectory. Midweek, community involvement leads to unexpected opportunities. Thursday and Friday favor technology projects and networking. The weekend invites you to dream big — your vision for the future is more achievable than you think.",
  Pisces: "Neptune deepens your intuition this week. Monday's dreams carry important messages — keep a journal nearby. By Wednesday, creative inspiration reaches a crescendo. Thursday brings a compassionate opportunity to help someone in need. The weekend is ideal for spiritual practices and artistic expression. The universe speaks to you in symbols and signs — pay attention."
};

const monthlyMessages: Record<string, string> = {
  Aries: "This month marks a powerful new chapter in your personal evolution. The first two weeks favor career ambitions — a promotion or recognition is highly likely. Financial matters stabilize after the 15th, offering relief and new investment opportunities. Romance heats up in the final week as Venus enters your relationship sector. Key dates: 8th for career moves, 17th for financial decisions, 25th for love connections. Physical energy is strong throughout — channel it into meaningful pursuits.",
  Taurus: "Stability meets excitement this month as unexpected opportunities arise in familiar territories. The first week brings clarity about a relationship that's been evolving. Finances improve significantly after the 10th — a raise, bonus, or return on investment materializes. Creative projects launched midmonth have staying power. The final week favors travel and expanding your worldview. Key dates: 5th for relationship clarity, 12th for financial gains, 22nd for creative breakthroughs.",
  Gemini: "Communication is your superpower this month, Gemini, and the cosmos amplifies it tenfold. The first ten days favor writing, speaking, and networking — doors open through conversation. Midmonth brings a significant learning opportunity that could redirect your career. Romantic connections deepen through honest dialogue after the 20th. Key dates: 3rd for networking wins, 15th for career pivots, 27th for romantic revelations.",
  Cancer: "Emotional intelligence guides you to remarkable achievements this month. Home and family matters dominate the first two weeks — a move, renovation, or family reunion brings joy. Career takes a welcome upward turn after the 16th. Financial security improves through a combination of discipline and luck. The month ends with a surge of creative energy. Key dates: 7th for family decisions, 18th for career advancement, 28th for creative expression.",
  Leo: "Your royal energy is at maximum this month, Leo. The first week brings recognition and applause — bask in it, you've earned it. Creative projects launched before the 15th have extraordinary potential. Romance is passionate and dramatic throughout, with a particularly magical period around the 20th. Financial matters require attention at month's end — plan ahead. Key dates: 4th for recognition, 13th for creative launches, 21st for romance.",
  Virgo: "This month rewards your dedication to excellence. Health improvements you initiated recently show remarkable results in the first two weeks. Career opportunities multiply after the 12th — your analytical skills are in high demand. A relationship reaches a new level of commitment midmonth. The final week favors financial planning and securing your future. Key dates: 6th for health milestones, 14th for career opportunities, 24th for relationship growth.",
  Libra: "Beauty, balance, and partnership define your month, Libra. The first week brings aesthetic inspiration — redesign, redecorate, or reinvent your personal style. Partnership matters (business and romantic) take center stage after the 10th. Financial improvements come through collaboration. The month ends with social celebrations that bring genuine joy. Key dates: 3rd for creative inspiration, 11th for partnerships, 26th for celebrations.",
  Scorpio: "Transformation is your theme this month, Scorpio. The first two weeks bring intense but necessary endings that clear space for rebirth. Financial matters take a dramatically positive turn after the 14th — an inheritance, investment return, or bonus changes your landscape. Romantic intensity builds throughout, reaching a crescendo at month's end. Key dates: 9th for necessary endings, 16th for financial transformation, 29th for romantic depth.",
  Sagittarius: "Adventure and expansion color your entire month. The first week brings travel opportunities or encounters with distant cultures. Education and learning reach new heights midmonth — consider enrolling in something that stretches your mind. Romance with a philosophical or international flavor enters the picture after the 20th. Key dates: 5th for travel/cultural experiences, 15th for educational breakthroughs, 23rd for romantic adventures.",
  Capricorn: "Ambition meets opportunity this month in powerful ways. The first two weeks favor strategic career moves — promotions, negotiations, and power plays all favor you. Financial discipline pays extraordinary dividends after the 15th. A relationship deepens through shared goals and mutual respect in the final week. Key dates: 8th for career power moves, 17th for financial rewards, 25th for relationship deepening.",
  Aquarius: "Innovation and community engagement define your month. The first week brings a revolutionary idea that could become your next big project. Social connections multiply after the 10th — networking events are especially fruitful. Technology plays a key role in your advancement throughout. The month ends with a humanitarian opportunity that feeds your soul. Key dates: 4th for innovative breakthroughs, 12th for networking, 28th for humanitarian engagement.",
  Pisces: "Spiritual growth and creative expression flow abundantly this month. The first two weeks bring profound intuitive insights — keep a dream journal and trust your visions. Creative projects launched midmonth carry special magic. Romance takes on a fairy-tale quality after the 20th. Financial matters benefit from your intuitive approach. Key dates: 7th for spiritual insights, 16th for creative magic, 24th for romantic fairy tales."
};

export function getDailyHoroscope(sign: string): DailyHoroscope {
  const data = dailyMessages[sign] || dailyMessages['Aries'];
  return { sign, period: 'daily', ...data };
}

export function getWeeklyHoroscope(sign: string): string {
  return weeklyMessages[sign] || weeklyMessages['Aries'];
}

export function getMonthlyHoroscope(sign: string): string {
  return monthlyMessages[sign] || monthlyMessages['Aries'];
}
