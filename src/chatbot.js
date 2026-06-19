// HoloLearn site assistant — a self-contained, client-side knowledge-base bot.
// No backend, no API cost: matches a visitor's question (English or Arabic keywords)
// against intents and replies from a curated knowledge base, with a contact fallback.
// (Can later be upgraded to the live HoloLearn AI backend if desired.)

const CONTACT =
  'You can reach us at <a href="mailto:ayashawky2441907@gmail.com">ayashawky2441907@gmail.com</a> or ' +
  '<a href="tel:+201067710420">+20 106 771 0420</a>.';

// Each intent: keyword patterns (substring match, lowercased) → answer (may contain HTML).
const KB = [
  { id: 'greet', patterns: ['hi', 'hello', 'hey', 'مرحبا', 'السلام', 'اهلا', 'أهلا'],
    a: 'Hi! 👋 I\'m the HoloLearn assistant. Ask me about VARK, the holo-teacher, languages, meetings, pricing, or how to get started.' },
  { id: 'about', patterns: ['what is hololearn', 'about', 'who are you', 'what do you', 'what is this', 'ما هي', 'ما هو'],
    a: 'HoloLearn turns any curriculum into an adaptive lesson for how each student learns — Visual, Aural, Read/Write, Kinesthetic — taught by a friendly 3D holo-teacher, in Arabic and English.' },
  { id: 'vark', patterns: ['vark', 'learning style', 'modalit', 'visual', 'aural', 'kinesthetic', 'read', 'أنماط', 'تعلم'],
    a: 'VARK = the four learning styles. Every lesson is generated in all four: Visual (diagrams), Aural (narration + podcast), Read/Write (full notes), and Kinesthetic (interactive practice + 3D). A quick quiz finds each student\'s strongest styles.' },
  { id: 'holo', patterns: ['holo', 'avatar', 'ai teacher', 'tutor', 'chatbot', 'teacher', '3d teacher', 'معلم', 'افاتار'],
    a: 'The holo-teacher is a customizable 3D AI tutor that explains any topic out loud — with voice and body language — and answers students\' questions, adapting to their learning style.' },
  { id: '3d', patterns: ['3d', 'ar', 'augmented', 'model', 'hologram', 'مجسم', 'ثلاث'],
    a: 'Lessons include curated 3D models and AR so students can explore concepts hands-on — each model has a "what is this?" explanation in text and audio.' },
  { id: 'lang', patterns: ['arabic', 'language', 'english', 'bilingual', 'عربي', 'لغة', 'انجليزي'],
    a: 'HoloLearn is fully bilingual — content, the holo-teacher\'s voice, and the interface in both Arabic and English, built for the Egyptian curriculum and beyond.' },
  { id: 'meet', patterns: ['meeting', 'call', 'video', 'parent teacher', 'interview', 'appointment', 'اجتماع', 'مكالمة', 'لقاء'],
    a: 'Teachers post availability and parents book a slot; everyone joins a real in-app video call at the time. Teachers can also start a live class meeting and students get a "Join" prompt.' },
  { id: 'dash', patterns: ['dashboard', 'admin', 'manage', 'school admin', 'super admin', 'لوحة', 'إدارة'],
    a: 'A web dashboard lets school and super admins manage schools, users, classes, content generation, attendance, quizzes, and feedback.' },
  { id: 'start', patterns: ['start', 'get started', 'how do i', 'how to', 'begin', 'setup', 'sign up', 'ابدأ', 'كيف'],
    a: 'Getting started takes minutes: students sign in with a school code and take the VARK quiz; parents register with their phone; teachers upload a textbook and AI builds the lesson. Want a demo? ' + CONTACT },
  { id: 'price', patterns: ['price', 'cost', 'pricing', 'plan', 'how much', 'subscription', 'سعر', 'تكلفة', 'اشتراك'],
    a: 'Pricing is tailored to each school. The best next step is a quick demo with your own curriculum — ' + CONTACT },
  { id: 'demo', patterns: ['demo', 'trial', 'try', 'book', 'request', 'تجربة', 'عرض'],
    a: 'Happy to set up a demo built from your curriculum! ' + CONTACT },
  { id: 'devices', patterns: ['device', 'app', 'android', 'ios', 'iphone', 'phone', 'download', 'تطبيق', 'هاتف'],
    a: 'There\'s a mobile app for students, parents, and teachers (iOS & Android), plus a web dashboard for admins.' },
  { id: 'content', patterns: ['curriculum', 'textbook', 'content', 'lesson', 'where do', 'generate', 'منهج', 'كتاب', 'درس'],
    a: 'Lessons come from your own curriculum — upload a textbook and our AI builds a complete lesson (notes, narrated video, podcast, diagrams, and matched 3D), grounded in the source.' },
  { id: 'privacy', patterns: ['privacy', 'data', 'secure', 'security', 'safe', 'خصوصية', 'بيانات', 'أمان'],
    a: 'Student data is scoped per school with role-based access. For details on data handling, reach our team — ' + CONTACT },
  { id: 'contact', patterns: ['contact', 'email', 'phone', 'reach', 'talk to', 'call you', 'تواصل', 'ايميل', 'هاتف', 'رقم'],
    a: CONTACT },
  { id: 'scores', patterns: ['score', 'scores', 'grade', 'grades', 'mark', 'marks', 'result', 'results', 'gpa', 'درجات', 'درجة', 'نتيجة', 'نتائج', 'علامات'],
    a: 'Teachers grade quizzes and assignments in the app; students see their own scores and points, and parents get their child\'s marks plus weekly reports — with notifications when new scores are posted.' },
  { id: 'progress', patterns: ['progress', 'report', 'reports', 'track', 'tracking', 'performance', 'analytics', 'تقدم', 'تقرير', 'تقارير', 'متابعة'],
    a: 'Everyone can follow progress: students see lesson completion and points, teachers track their classes, and parents get weekly progress reports per child.' },
  { id: 'quiz', patterns: ['quiz', 'quizzes', 'test', 'exam', 'assessment', 'questions', 'اختبار', 'امتحان', 'اسئلة', 'أسئلة'],
    a: 'Teachers build quizzes (with an AI-draft option from the lesson), students take them in-app, results are graded automatically or with teacher override, and marks flow to parents.' },
  { id: 'points', patterns: ['point', 'points', 'badge', 'badges', 'reward', 'gamif', 'streak', 'leaderboard', 'نقاط', 'مكافأ', 'شارة'],
    a: 'Students earn points, badges, and streaks as they learn — a gentle gamification layer to keep motivation high.' },
  { id: 'attendance', patterns: ['attendance', 'present', 'absent', 'roster', 'حضور', 'غياب'],
    a: 'Teachers mark daily attendance per class; students and parents can see the attendance history.' },
  { id: 'homework', patterns: ['homework', 'assignment', 'assignments', 'task', 'tasks', 'واجب', 'مهام', 'تكليف'],
    a: 'Teachers post assignments/homework; students submit in the app and teachers grade them, with marks shared to parents.' },
  { id: 'feedback', patterns: ['feedback', 'complaint', 'complain', 'suggestion', 'recommend', 'support', 'help', 'شكوى', 'اقتراح', 'ملاحظ', 'دعم'],
    a: 'From the app\'s Help center, students, parents, and teachers can send a complaint, recommendation, or bug report — it\'s routed to the right school or platform dashboard. For sales/support: ' + CONTACT },
  { id: 'thanks', patterns: ['thank', 'thanks', 'شكرا', 'شكراً'],
    a: 'You\'re welcome! 😊 Anything else you\'d like to know about HoloLearn?' },
];

const CHIPS = [
  { label: 'What is HoloLearn?', q: 'what is hololearn' },
  { label: 'VARK?', q: 'vark' },
  { label: 'Does it work in Arabic?', q: 'arabic' },
  { label: 'Live meetings?', q: 'meeting' },
  { label: 'Get a demo', q: 'demo' },
];

const FALLBACK =
  'Good question! I\'m a simple assistant, so I might not have that exact answer. ' +
  'Try one of the suggestions, or reach our team directly — ' + CONTACT;

// Levenshtein edit distance (small, for typo tolerance).
function lev(a, b) {
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 2) return 3; // early out — we never accept >2 anyway
  const dp = Array.from({ length: m + 1 }, (_, i) => i);
  for (let j = 1; j <= n; j++) {
    let prev = dp[0]; dp[0] = j;
    for (let i = 1; i <= m; i++) {
      const tmp = dp[i];
      dp[i] = Math.min(dp[i] + 1, dp[i - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[m];
}

function tokenize(s) {
  return s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
}

// A token matches a keyword if equal, or within a small edit distance (typo-tolerant
// for words of 4+ chars: "scors"→"scores", "lanugage"→"language").
function tokenMatches(tok, key) {
  if (tok === key || tok.includes(key) || key.includes(tok)) return true;
  if (key.length >= 4 && tok.length >= 4) return lev(tok, key) <= (key.length >= 7 ? 2 : 1);
  return false;
}

function answerFor(text) {
  const t = (text || '').toLowerCase().trim();
  if (!t) return null;
  const toks = tokenize(t);
  let best = null, bestScore = 0;
  for (const intent of KB) {
    let score = 0;
    for (const p of intent.patterns) {
      if (p.includes(' ')) {                       // multi-word phrase
        if (t.includes(p)) score += p.length * 2;
        else if (p.split(' ').every((w) => toks.some((tk) => tokenMatches(tk, w)))) score += p.length;
      } else if (toks.some((tk) => tokenMatches(tk, p))) {
        score += p.length;                          // single keyword (typo-tolerant)
      }
    }
    if (score > bestScore) { bestScore = score; best = intent; }
  }
  return best ? best.a : FALLBACK;
}

export function initChatbot() {
  const box = document.getElementById('chatbot');
  const launch = document.getElementById('chatLaunch');
  const closeBtn = document.getElementById('chatClose');
  const panel = document.getElementById('chatPanel');
  const msgs = document.getElementById('chatMsgs');
  const chips = document.getElementById('chatChips');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatText');
  if (!box || !launch || !msgs || !form) return;

  let greeted = false;
  const scroll = () => { msgs.scrollTop = msgs.scrollHeight; };

  function add(text, who) {
    const el = document.createElement('div');
    el.className = 'cmsg cmsg--' + who;
    el.innerHTML = text;
    msgs.appendChild(el);
    scroll();
  }

  function botReply(text) {
    const typing = document.createElement('div');
    typing.className = 'ctyping';
    typing.innerHTML = '<span></span><span></span><span></span>';
    msgs.appendChild(typing); scroll();
    const delay = Math.min(420 + text.length * 6, 1100);
    setTimeout(() => { typing.remove(); add(text, 'bot'); }, delay);
  }

  function renderChips() {
    chips.innerHTML = '';
    CHIPS.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = c.label;
      b.addEventListener('click', () => handle(c.q, c.label));
      chips.appendChild(b);
    });
  }

  function handle(query, display) {
    add(display || query, 'user');
    botReply(answerFor(query));
  }

  function open() {
    box.classList.add('open', 'seen');
    launch.setAttribute('aria-expanded', 'true');
    panel.setAttribute('aria-hidden', 'false');
    if (!greeted) {
      greeted = true;
      botReply('Hi! 👋 I\'m the HoloLearn assistant. Ask me anything, or pick a topic below.');
      renderChips();
    }
    setTimeout(() => input && input.focus(), 250);
  }
  function close() {
    box.classList.remove('open');
    launch.setAttribute('aria-expanded', 'false');
    panel.setAttribute('aria-hidden', 'true');
  }

  launch.addEventListener('click', () => (box.classList.contains('open') ? close() : open()));
  closeBtn && closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && box.classList.contains('open')) close(); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) return;
    input.value = '';
    handle(v);
  });
}
