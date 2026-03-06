import { useState, useEffect, useRef } from "react";
import Head from "next/head";

// ============================================================
// SOLITUDE CIRCLE — App Interactive Prototype V1
// 孤独经济小狗社圈 — 可交互原型
// ============================================================

const COLORS = {
  deepNavy: "#0A1628",
  navy: "#12203A",
  darkBlue: "#1A2E4A",
  midBlue: "#1E3A5F",
  accentBlue: "#4A8BC2",
  healingBlue: "#6BB5E0",
  gold: "#C9A84C",
  brightGold: "#E8C55A",
  warmGold: "#D4AF37",
  cream: "#F5F0E6",
  softWhite: "#FAFAF7",
  muted: "#8A9BB5",
  mutedLight: "#A8B8CC",
  cardBg: "rgba(26, 46, 74, 0.6)",
  cardBorder: "rgba(74, 139, 194, 0.15)",
  success: "#5BC4A0",
  coral: "#E07A6B",
};

const LANG = {
  en: {
    appName: "Solitude Circle",
    tagline: "We are each other's companions.",
    taglineSub: "You are not alone. You are seen.",
    login: "Sign In",
    register: "Create Account",
    email: "Email",
    password: "Password",
    name: "Your Name",
    welcome: "Welcome back",
    orContinue: "or continue with",
    // Tabs
    tabHome: "Home",
    tabCommunity: "Community",
    tabNFC: "NFC",
    tabProfile: "Profile",
    // Home
    goodMorning: "Good morning",
    nearbyMembers: "Circle Members Nearby",
    membersAround: "members around you",
    startWalk: "Start Walk",
    recentActivity: "Community Moments",
    viewAll: "View All",
    // Community
    communityTitle: "Community",
    joinChannel: "Join",
    joined: "Joined",
    members: "members",
    sendMessage: "Share a moment...",
    send: "Send",
    // NFC
    nfcTitle: "NFC Connect",
    nfcDesc: "Tap your collar or bracelet to connect",
    scanning: "Scanning...",
    tapToScan: "Tap to Scan",
    nfcSuccess: "Connected!",
    nfcWelcome: "Welcome to the Circle",
    // Profile
    profileTitle: "My Profile",
    myPets: "My Companions",
    addPet: "Add Pet",
    petName: "Pet Name",
    petBreed: "Breed",
    petAge: "Age",
    save: "Save",
    settings: "Settings",
    language: "Language",
    notifications: "Notifications",
    darkMode: "Dark Mode",
    about: "About Solitude Circle",
    version: "V1.0",
    // Onboarding
    onboard1Title: "Find Your Circle",
    onboard1Desc: "Connect with fellow dog lovers who understand that solitude is a shared language.",
    onboard2Title: "Walk Together",
    onboard2Desc: "Discover Circle members nearby. Your collar lights the way.",
    onboard3Title: "Heal Together",
    onboard3Desc: "Art therapy meets community. Every collar is a declaration.",
    getStarted: "Get Started",
    skip: "Skip",
    next: "Next",
  },
  zh: {
    appName: "孤独经济小狗社圈",
    tagline: "我们都是彼此的同伴。",
    taglineSub: "你不是孤独的，你被看见了。",
    login: "登录",
    register: "创建账号",
    email: "邮箱",
    password: "密码",
    name: "你的名字",
    welcome: "欢迎回来",
    orContinue: "或通过以下方式继续",
    tabHome: "首页",
    tabCommunity: "社群",
    tabNFC: "NFC",
    tabProfile: "我的",
    goodMorning: "早上好",
    nearbyMembers: "附近的Circle成员",
    membersAround: "位成员在你附近",
    startWalk: "开始遛狗",
    recentActivity: "社群动态",
    viewAll: "查看全部",
    communityTitle: "社群",
    joinChannel: "加入",
    joined: "已加入",
    members: "位成员",
    sendMessage: "分享此刻...",
    send: "发送",
    nfcTitle: "NFC 连接",
    nfcDesc: "将项圈或手环靠近手机",
    scanning: "扫描中...",
    tapToScan: "点击扫描",
    nfcSuccess: "连接成功！",
    nfcWelcome: "欢迎加入 Circle",
    profileTitle: "我的主页",
    myPets: "我的伙伴",
    addPet: "添加宠物",
    petName: "宠物名字",
    petBreed: "品种",
    petAge: "年龄",
    save: "保存",
    settings: "设置",
    language: "语言",
    notifications: "通知",
    darkMode: "深色模式",
    about: "关于孤独经济小狗社圈",
    version: "V1.0",
    onboard1Title: "找到你的圈子",
    onboard1Desc: "连接每一位理解孤独是共同语言的爱狗人士。",
    onboard2Title: "一起散步",
    onboard2Desc: "发现附近的Circle成员，你的项圈照亮前路。",
    onboard3Title: "一起疗愈",
    onboard3Desc: "艺术疗愈遇上社群。每一条项圈都是一枚宣言。",
    getStarted: "开始",
    skip: "跳过",
    next: "下一步",
  },
};

// Fake data
const CITIES = [
  { id: 1, name: { en: "London", zh: "伦敦" }, emoji: "🇬🇧", count: 234, joined: true },
  { id: 2, name: { en: "Berlin", zh: "柏林" }, emoji: "🇩🇪", count: 187, joined: false },
  { id: 3, name: { en: "Amsterdam", zh: "阿姆斯特丹" }, emoji: "🇳🇱", count: 156, joined: false },
  { id: 4, name: { en: "Paris", zh: "巴黎" }, emoji: "🇫🇷", count: 312, joined: false },
  { id: 5, name: { en: "Shanghai", zh: "上海" }, emoji: "🇨🇳", count: 445, joined: true },
  { id: 6, name: { en: "Shenzhen", zh: "深圳" }, emoji: "🇨🇳", count: 198, joined: false },
];

const MESSAGES = [
  { id: 1, user: "Emma W.", avatar: "🐕", text: { en: "Just had the most peaceful walk in Hyde Park with Biscuit. The golden hour light was magical today.", zh: "刚和Biscuit在海德公园散了步，夕阳太美了。" }, time: "2m", likes: 12 },
  { id: 2, user: "Liam K.", avatar: "🐩", text: { en: "My poodle Luna and I matching with our Circle sets today! 💙", zh: "我和Luna今天戴了同款Circle套装出门！💙" }, time: "15m", likes: 28 },
  { id: 3, user: "小雨", avatar: "🐶", text: { en: "Anyone at Fuxing Park right now? Mochi wants to play!", zh: "有人在复兴公园吗？Mochi想找小伙伴玩！" }, time: "32m", likes: 5 },
];

const NEARBY = [
  { name: "Sarah & Coco", distance: "120m", breed: "Corgi", avatar: "🐕" },
  { name: "Alex & Bear", distance: "350m", breed: "Golden", avatar: "🐕‍🦺" },
  { name: "小明 & 豆豆", distance: "500m", breed: "Shiba", avatar: "🐕" },
];

// ============================================================
// COMPONENTS
// ============================================================

// Animated ring logo
const CircleLogo = ({ size = 48, animate = false }) => (
  <div style={{ width: size, height: size, position: "relative" }}>
    <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={COLORS.gold} />
          <stop offset="100%" stopColor={COLORS.brightGold} />
        </linearGradient>
        <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={COLORS.accentBlue} />
          <stop offset="100%" stopColor={COLORS.healingBlue} />
        </linearGradient>
      </defs>
      <circle cx="38" cy="50" r="28" fill="none" stroke="url(#goldGrad)" strokeWidth="3.5"
        style={animate ? { animation: "pulseRing1 3s ease-in-out infinite" } : {}} />
      <circle cx="62" cy="50" r="28" fill="none" stroke="url(#blueGrad)" strokeWidth="3.5"
        style={animate ? { animation: "pulseRing2 3s ease-in-out infinite" } : {}} />
      <ellipse cx="50" cy="50" rx="8" ry="20" fill="none" stroke={COLORS.warmGold} strokeWidth="1.5" opacity="0.4" />
    </svg>
  </div>
);

// Phone frame wrapper
const PhoneFrame = ({ children }) => (
  <div style={{
    width: 375, maxWidth: "100%", height: 812, maxHeight: "95vh",
    borderRadius: 44, overflow: "hidden", position: "relative",
    background: COLORS.deepNavy,
    boxShadow: `0 0 0 2px ${COLORS.darkBlue}, 0 25px 80px rgba(0,0,0,0.5), 0 0 120px rgba(74,139,194,0.08)`,
    fontFamily: "'SF Pro Display', -apple-system, 'Helvetica Neue', sans-serif",
  }}>
    {/* Status bar */}
    <div style={{
      height: 54, display: "flex", alignItems: "flex-end", justifyContent: "space-between",
      padding: "0 28px 6px", background: "transparent", position: "relative", zIndex: 100,
    }}>
      <span style={{ color: COLORS.softWhite, fontSize: 15, fontWeight: 600 }}>9:41</span>
      <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
        <svg width="17" height="12" viewBox="0 0 17 12"><rect x="0" y="7" width="3" height="5" rx="0.5" fill={COLORS.softWhite}/><rect x="4.5" y="4.5" width="3" height="7.5" rx="0.5" fill={COLORS.softWhite}/><rect x="9" y="2" width="3" height="10" rx="0.5" fill={COLORS.softWhite}/><rect x="13.5" y="0" width="3" height="12" rx="0.5" fill={COLORS.softWhite}/></svg>
        <svg width="25" height="12" viewBox="0 0 25 12"><rect x="0" y="0" width="22" height="12" rx="3" stroke={COLORS.softWhite} strokeWidth="1" fill="none"/><rect x="2" y="2" width="16" height="8" rx="1.5" fill={COLORS.success}/><rect x="23" y="3.5" width="2" height="5" rx="1" fill={COLORS.softWhite}/></svg>
      </div>
    </div>
    {/* Content */}
    <div style={{ height: "calc(100% - 54px)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      {children}
    </div>
    {/* Home indicator */}
    <div style={{
      position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)",
      width: 134, height: 5, borderRadius: 3, background: "rgba(255,255,255,0.25)", zIndex: 100,
    }} />
  </div>
);

// Tab bar
const TabBar = ({ active, onChange, lang }) => {
  const t = LANG[lang];
  const tabs = [
    { key: "home", label: t.tabHome, icon: "⌂" },
    { key: "community", label: t.tabCommunity, icon: "◎" },
    { key: "nfc", label: t.tabNFC, icon: "◈" },
    { key: "profile", label: t.tabProfile, icon: "○" },
  ];
  return (
    <div style={{
      display: "flex", justifyContent: "space-around", alignItems: "center",
      padding: "8px 0 28px", background: `linear-gradient(180deg, transparent, ${COLORS.deepNavy})`,
      borderTop: `1px solid ${COLORS.cardBorder}`,
    }}>
      {tabs.map(tab => (
        <button key={tab.key} onClick={() => onChange(tab.key)} style={{
          background: "none", border: "none", cursor: "pointer",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "4px 16px",
          color: active === tab.key ? COLORS.brightGold : COLORS.muted,
          transition: "color 0.2s",
        }}>
          <span style={{ fontSize: 22, lineHeight: 1 }}>{tab.icon}</span>
          <span style={{ fontSize: 10, fontWeight: 500, letterSpacing: 0.5 }}>{tab.label}</span>
        </button>
      ))}
    </div>
  );
};

// ============================================================
// SCREENS
// ============================================================

// Onboarding
const OnboardingScreen = ({ lang, onComplete }) => {
  const [step, setStep] = useState(0);
  const t = LANG[lang];
  const steps = [
    { title: t.onboard1Title, desc: t.onboard1Desc, visual: "🌙" },
    { title: t.onboard2Title, desc: t.onboard2Desc, visual: "🐾" },
    { title: t.onboard3Title, desc: t.onboard3Desc, visual: "💙" },
  ];

  return (
    <div style={{
      flex: 1, display: "flex", flexDirection: "column", justifyContent: "center",
      padding: "40px 32px", textAlign: "center",
      background: `radial-gradient(ellipse at 50% 30%, ${COLORS.darkBlue}, ${COLORS.deepNavy})`,
    }}>
      <div style={{ fontSize: 72, marginBottom: 32, filter: "drop-shadow(0 0 20px rgba(74,139,194,0.3))" }}>
        {steps[step].visual}
      </div>
      <div style={{ marginBottom: 16 }}>
        <CircleLogo size={56} animate />
      </div>
      <h2 style={{ color: COLORS.softWhite, fontSize: 26, fontWeight: 700, margin: "0 0 12px", letterSpacing: -0.5 }}>
        {steps[step].title}
      </h2>
      <p style={{ color: COLORS.mutedLight, fontSize: 15, lineHeight: 1.6, margin: "0 0 40px" }}>
        {steps[step].desc}
      </p>
      {/* Dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 32 }}>
        {steps.map((_, i) => (
          <div key={i} style={{
            width: i === step ? 24 : 8, height: 8, borderRadius: 4,
            background: i === step ? COLORS.brightGold : COLORS.darkBlue,
            transition: "all 0.3s",
          }} />
        ))}
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        <button onClick={onComplete} style={{
          flex: 1, padding: "14px", borderRadius: 14, border: `1px solid ${COLORS.cardBorder}`,
          background: "transparent", color: COLORS.muted, fontSize: 15, cursor: "pointer",
        }}>{t.skip}</button>
        <button onClick={() => step < 2 ? setStep(step + 1) : onComplete()} style={{
          flex: 2, padding: "14px", borderRadius: 14, border: "none",
          background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.brightGold})`,
          color: COLORS.deepNavy, fontSize: 15, fontWeight: 700, cursor: "pointer",
          boxShadow: `0 4px 20px rgba(201,168,76,0.3)`,
        }}>{step < 2 ? t.next : t.getStarted}</button>
      </div>
    </div>
  );
};

// Login
const LoginScreen = ({ lang, onLogin }) => {
  const t = LANG[lang];
  return (
    <div style={{
      flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "40px 28px",
      background: `radial-gradient(ellipse at 50% 20%, ${COLORS.darkBlue}, ${COLORS.deepNavy})`,
    }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <CircleLogo size={64} animate />
        <h1 style={{ color: COLORS.softWhite, fontSize: 28, fontWeight: 700, margin: "16px 0 4px", letterSpacing: -0.5 }}>
          {t.appName}
        </h1>
        <p style={{ color: COLORS.gold, fontSize: 14, fontStyle: "italic", margin: 0 }}>{t.tagline}</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
        <input placeholder={t.email} style={{
          padding: "15px 18px", borderRadius: 14, border: `1px solid ${COLORS.cardBorder}`,
          background: COLORS.cardBg, color: COLORS.softWhite, fontSize: 15, outline: "none",
        }} />
        <input placeholder={t.password} type="password" style={{
          padding: "15px 18px", borderRadius: 14, border: `1px solid ${COLORS.cardBorder}`,
          background: COLORS.cardBg, color: COLORS.softWhite, fontSize: 15, outline: "none",
        }} />
      </div>
      <button onClick={onLogin} style={{
        padding: "16px", borderRadius: 14, border: "none", cursor: "pointer",
        background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.brightGold})`,
        color: COLORS.deepNavy, fontSize: 16, fontWeight: 700, marginBottom: 16,
        boxShadow: `0 4px 24px rgba(201,168,76,0.3)`,
      }}>{t.login}</button>
      <button onClick={onLogin} style={{
        padding: "16px", borderRadius: 14, cursor: "pointer",
        border: `1px solid ${COLORS.gold}`, background: "transparent",
        color: COLORS.gold, fontSize: 15, fontWeight: 600, marginBottom: 24,
      }}>{t.register}</button>
      <p style={{ color: COLORS.muted, fontSize: 12, textAlign: "center" }}>{t.orContinue}</p>
      <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 12 }}>
        {["Google", "Apple", "WeChat"].map(p => (
          <div key={p} style={{
            width: 52, height: 52, borderRadius: 14, border: `1px solid ${COLORS.cardBorder}`,
            background: COLORS.cardBg, display: "flex", alignItems: "center", justifyContent: "center",
            color: COLORS.mutedLight, fontSize: 11, fontWeight: 500, cursor: "pointer",
          }}>{p === "WeChat" ? "微信" : p}</div>
        ))}
      </div>
    </div>
  );
};

// Home Screen
const HomeScreen = ({ lang }) => {
  const t = LANG[lang];
  const [walkActive, setWalkActive] = useState(false);

  return (
    <div style={{
      flex: 1, overflow: "auto", padding: "0 20px 20px",
      background: `linear-gradient(180deg, ${COLORS.darkBlue} 0%, ${COLORS.deepNavy} 40%)`,
    }}>
      {/* Greeting */}
      <div style={{ padding: "20px 0 16px" }}>
        <p style={{ color: COLORS.muted, fontSize: 14, margin: 0 }}>{t.goodMorning} ✨</p>
        <h1 style={{ color: COLORS.softWhite, fontSize: 28, fontWeight: 700, margin: "4px 0 0", letterSpacing: -0.5 }}>Krish</h1>
      </div>

      {/* Nearby card */}
      <div style={{
        borderRadius: 20, padding: "20px",
        background: `linear-gradient(135deg, ${COLORS.midBlue}, ${COLORS.darkBlue})`,
        border: `1px solid ${COLORS.cardBorder}`, marginBottom: 20,
        boxShadow: `0 8px 32px rgba(0,0,0,0.2)`,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <h3 style={{ color: COLORS.softWhite, fontSize: 16, fontWeight: 600, margin: 0 }}>{t.nearbyMembers}</h3>
            <p style={{ color: COLORS.gold, fontSize: 13, margin: "4px 0 0" }}>3 {t.membersAround}</p>
          </div>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: `linear-gradient(135deg, ${COLORS.gold}22, ${COLORS.gold}11)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            border: `1px solid ${COLORS.gold}33`,
          }}>
            <CircleLogo size={28} />
          </div>
        </div>

        {NEARBY.map((person, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 12, padding: "10px 0",
            borderTop: i > 0 ? `1px solid ${COLORS.cardBorder}` : "none",
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12, background: `${COLORS.accentBlue}22`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
              border: `1px solid ${COLORS.accentBlue}33`,
            }}>{person.avatar}</div>
            <div style={{ flex: 1 }}>
              <p style={{ color: COLORS.softWhite, fontSize: 14, fontWeight: 600, margin: 0 }}>{person.name}</p>
              <p style={{ color: COLORS.muted, fontSize: 12, margin: "2px 0 0" }}>{person.breed} · {person.distance}</p>
            </div>
            <div style={{
              width: 8, height: 8, borderRadius: 4, background: COLORS.success,
              boxShadow: `0 0 8px ${COLORS.success}66`,
            }} />
          </div>
        ))}

        <button onClick={() => setWalkActive(!walkActive)} style={{
          width: "100%", padding: "14px", borderRadius: 14, border: "none", cursor: "pointer",
          marginTop: 12, fontWeight: 700, fontSize: 14, letterSpacing: 0.5,
          background: walkActive
            ? `linear-gradient(135deg, ${COLORS.coral}, #c0564a)`
            : `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.brightGold})`,
          color: walkActive ? COLORS.softWhite : COLORS.deepNavy,
          boxShadow: walkActive
            ? `0 4px 20px rgba(224,122,107,0.3)`
            : `0 4px 20px rgba(201,168,76,0.3)`,
          transition: "all 0.3s",
        }}>
          {walkActive ? "● " : ""}
          {walkActive ? (lang === "en" ? "Walking... Tap to stop" : "遛狗中... 点击停止") : t.startWalk}
        </button>
      </div>

      {/* Recent Activity */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <h3 style={{ color: COLORS.softWhite, fontSize: 17, fontWeight: 600, margin: 0 }}>{t.recentActivity}</h3>
        <span style={{ color: COLORS.gold, fontSize: 13, cursor: "pointer" }}>{t.viewAll}</span>
      </div>

      {MESSAGES.map(msg => (
        <div key={msg.id} style={{
          borderRadius: 16, padding: "16px", marginBottom: 10,
          background: COLORS.cardBg, border: `1px solid ${COLORS.cardBorder}`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10, background: `${COLORS.accentBlue}22`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
              border: `1px solid ${COLORS.accentBlue}22`,
            }}>{msg.avatar}</div>
            <div style={{ flex: 1 }}>
              <span style={{ color: COLORS.softWhite, fontSize: 14, fontWeight: 600 }}>{msg.user}</span>
              <span style={{ color: COLORS.muted, fontSize: 12, marginLeft: 8 }}>{msg.time}</span>
            </div>
            <span style={{ color: COLORS.gold, fontSize: 12 }}>♡ {msg.likes}</span>
          </div>
          <p style={{ color: COLORS.mutedLight, fontSize: 14, lineHeight: 1.5, margin: 0 }}>
            {msg.text[lang]}
          </p>
        </div>
      ))}
    </div>
  );
};

// Community Screen
const CommunityScreen = ({ lang }) => {
  const t = LANG[lang];
  const [joinedCities, setJoinedCities] = useState(new Set([1, 5]));
  const [activeCity, setActiveCity] = useState(null);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { user: "Emma", text: lang === "en" ? "Beautiful day for a walk! 🐕" : "今天遛狗太舒服了！🐕", time: "10:32" },
    { user: "Tom", text: lang === "en" ? "Anyone near Regent's Park?" : "有人在摄政公园附近吗？", time: "10:45" },
    { user: lang === "en" ? "Sarah" : "小薇", text: lang === "en" ? "Coco just made a new friend! 💛" : "Coco刚交了个新朋友！💛", time: "11:02" },
  ]);

  const toggleJoin = (id) => {
    const next = new Set(joinedCities);
    if (next.has(id)) next.delete(id); else next.add(id);
    setJoinedCities(next);
  };

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    setChatMessages([...chatMessages, { user: "Krish", text: chatInput, time: "now" }]);
    setChatInput("");
  };

  if (activeCity) {
    const city = CITIES.find(c => c.id === activeCity);
    return (
      <div style={{
        flex: 1, display: "flex", flexDirection: "column",
        background: COLORS.deepNavy,
      }}>
        {/* Chat header */}
        <div style={{
          padding: "16px 20px", display: "flex", alignItems: "center", gap: 12,
          borderBottom: `1px solid ${COLORS.cardBorder}`,
          background: `linear-gradient(180deg, ${COLORS.darkBlue}, ${COLORS.deepNavy})`,
        }}>
          <button onClick={() => setActiveCity(null)} style={{
            background: "none", border: "none", color: COLORS.gold, fontSize: 22, cursor: "pointer", padding: 0,
          }}>←</button>
          <span style={{ fontSize: 20 }}>{city.emoji}</span>
          <div>
            <h3 style={{ color: COLORS.softWhite, fontSize: 16, fontWeight: 600, margin: 0 }}>{city.name[lang]}</h3>
            <p style={{ color: COLORS.muted, fontSize: 12, margin: 0 }}>{city.count} {t.members}</p>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflow: "auto", padding: "16px 20px" }}>
          {chatMessages.map((msg, i) => (
            <div key={i} style={{
              marginBottom: 16,
              display: "flex", flexDirection: "column",
              alignItems: msg.user === "Krish" ? "flex-end" : "flex-start",
            }}>
              <span style={{ color: COLORS.gold, fontSize: 12, marginBottom: 4, fontWeight: 600 }}>{msg.user}</span>
              <div style={{
                maxWidth: "75%", padding: "12px 16px", borderRadius: 16,
                background: msg.user === "Krish"
                  ? `linear-gradient(135deg, ${COLORS.gold}33, ${COLORS.gold}22)`
                  : COLORS.cardBg,
                border: `1px solid ${msg.user === "Krish" ? COLORS.gold + "44" : COLORS.cardBorder}`,
              }}>
                <p style={{ color: COLORS.softWhite, fontSize: 14, lineHeight: 1.5, margin: 0 }}>{msg.text}</p>
              </div>
              <span style={{ color: COLORS.muted, fontSize: 11, marginTop: 4 }}>{msg.time}</span>
            </div>
          ))}
        </div>

        {/* Input */}
        <div style={{
          padding: "12px 20px 32px", display: "flex", gap: 10,
          borderTop: `1px solid ${COLORS.cardBorder}`,
          background: COLORS.navy,
        }}>
          <input
            value={chatInput}
            onChange={e => setChatInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage()}
            placeholder={t.sendMessage}
            style={{
              flex: 1, padding: "12px 16px", borderRadius: 14,
              border: `1px solid ${COLORS.cardBorder}`, background: COLORS.cardBg,
              color: COLORS.softWhite, fontSize: 14, outline: "none",
            }}
          />
          <button onClick={sendMessage} style={{
            padding: "12px 20px", borderRadius: 14, border: "none", cursor: "pointer",
            background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.brightGold})`,
            color: COLORS.deepNavy, fontWeight: 700, fontSize: 13,
          }}>{t.send}</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      flex: 1, overflow: "auto", padding: "0 20px 20px",
      background: `linear-gradient(180deg, ${COLORS.darkBlue} 0%, ${COLORS.deepNavy} 40%)`,
    }}>
      <div style={{ padding: "20px 0 16px" }}>
        <h1 style={{ color: COLORS.softWhite, fontSize: 28, fontWeight: 700, margin: 0, letterSpacing: -0.5 }}>{t.communityTitle}</h1>
        <p style={{ color: COLORS.muted, fontSize: 14, margin: "4px 0 0" }}>{t.taglineSub}</p>
      </div>

      {CITIES.map(city => (
        <div key={city.id} onClick={() => joinedCities.has(city.id) && setActiveCity(city.id)} style={{
          borderRadius: 16, padding: "16px", marginBottom: 10,
          background: COLORS.cardBg, border: `1px solid ${COLORS.cardBorder}`,
          display: "flex", alignItems: "center", gap: 14,
          cursor: joinedCities.has(city.id) ? "pointer" : "default",
          transition: "border-color 0.2s",
        }}>
          <span style={{ fontSize: 28 }}>{city.emoji}</span>
          <div style={{ flex: 1 }}>
            <h3 style={{ color: COLORS.softWhite, fontSize: 16, fontWeight: 600, margin: 0 }}>{city.name[lang]}</h3>
            <p style={{ color: COLORS.muted, fontSize: 13, margin: "2px 0 0" }}>{city.count} {t.members}</p>
          </div>
          <button onClick={(e) => { e.stopPropagation(); toggleJoin(city.id); }} style={{
            padding: "8px 18px", borderRadius: 10, cursor: "pointer", fontSize: 13, fontWeight: 600,
            border: joinedCities.has(city.id) ? `1px solid ${COLORS.success}66` : `1px solid ${COLORS.gold}`,
            background: joinedCities.has(city.id) ? `${COLORS.success}15` : "transparent",
            color: joinedCities.has(city.id) ? COLORS.success : COLORS.gold,
            transition: "all 0.2s",
          }}>
            {joinedCities.has(city.id) ? t.joined : t.joinChannel}
          </button>
        </div>
      ))}
    </div>
  );
};

// NFC Screen
const NFCScreen = ({ lang }) => {
  const t = LANG[lang];
  const [state, setState] = useState("idle"); // idle, scanning, success

  const startScan = () => {
    setState("scanning");
    setTimeout(() => setState("success"), 2500);
    setTimeout(() => setState("idle"), 5500);
  };

  return (
    <div style={{
      flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: "40px 32px",
      background: `radial-gradient(ellipse at 50% 40%, ${COLORS.darkBlue}, ${COLORS.deepNavy})`,
    }}>
      <h2 style={{ color: COLORS.softWhite, fontSize: 24, fontWeight: 700, margin: "0 0 8px" }}>{t.nfcTitle}</h2>
      <p style={{ color: COLORS.muted, fontSize: 14, margin: "0 0 48px", textAlign: "center" }}>{t.nfcDesc}</p>

      {/* NFC Circle Animation */}
      <div onClick={state === "idle" ? startScan : undefined} style={{
        width: 200, height: 200, borderRadius: "50%", position: "relative", cursor: state === "idle" ? "pointer" : "default",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: state === "success"
          ? `radial-gradient(circle, ${COLORS.success}22, transparent)`
          : `radial-gradient(circle, ${COLORS.gold}11, transparent)`,
        transition: "all 0.5s",
      }}>
        {/* Ripple rings */}
        {(state === "scanning" || state === "success") && [0, 1, 2].map(i => (
          <div key={i} style={{
            position: "absolute", inset: -20 - i * 25, borderRadius: "50%",
            border: `1.5px solid ${state === "success" ? COLORS.success : COLORS.gold}`,
            opacity: 0,
            animation: `nfcRipple 2s ${i * 0.4}s ease-out infinite`,
          }} />
        ))}

        <div style={{
          width: 120, height: 120, borderRadius: "50%",
          background: `linear-gradient(135deg, ${state === "success" ? COLORS.success + "33" : COLORS.gold + "22"}, transparent)`,
          border: `2px solid ${state === "success" ? COLORS.success : COLORS.gold}44`,
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.5s",
        }}>
          {state === "idle" && <CircleLogo size={56} />}
          {state === "scanning" && (
            <div style={{
              width: 40, height: 40, borderRadius: "50%",
              border: `3px solid ${COLORS.gold}44`, borderTopColor: COLORS.gold,
              animation: "spin 1s linear infinite",
            }} />
          )}
          {state === "success" && (
            <span style={{ fontSize: 48, animation: "fadeIn 0.5s" }}>✓</span>
          )}
        </div>
      </div>

      <p style={{
        color: state === "success" ? COLORS.success : state === "scanning" ? COLORS.gold : COLORS.muted,
        fontSize: 16, fontWeight: 600, marginTop: 32, transition: "color 0.3s",
      }}>
        {state === "idle" ? t.tapToScan : state === "scanning" ? t.scanning : t.nfcSuccess}
      </p>
      {state === "success" && (
        <p style={{ color: COLORS.mutedLight, fontSize: 14, marginTop: 8, animation: "fadeIn 0.5s" }}>
          {t.nfcWelcome}
        </p>
      )}
    </div>
  );
};

// Profile Screen
const ProfileScreen = ({ lang, setLang }) => {
  const t = LANG[lang];
  const [showAddPet, setShowAddPet] = useState(false);
  const [pets, setPets] = useState([
    { name: "Mochi", breed: "Corgi", age: "2" },
  ]);
  const [newPet, setNewPet] = useState({ name: "", breed: "", age: "" });

  const addPet = () => {
    if (newPet.name) {
      setPets([...pets, newPet]);
      setNewPet({ name: "", breed: "", age: "" });
      setShowAddPet(false);
    }
  };

  return (
    <div style={{
      flex: 1, overflow: "auto", padding: "0 20px 20px",
      background: `linear-gradient(180deg, ${COLORS.darkBlue} 0%, ${COLORS.deepNavy} 40%)`,
    }}>
      {/* Profile header */}
      <div style={{ textAlign: "center", padding: "24px 0 20px" }}>
        <div style={{
          width: 80, height: 80, borderRadius: 24, margin: "0 auto 12px",
          background: `linear-gradient(135deg, ${COLORS.gold}33, ${COLORS.accentBlue}33)`,
          border: `2px solid ${COLORS.gold}44`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 36,
        }}>K</div>
        <h2 style={{ color: COLORS.softWhite, fontSize: 22, fontWeight: 700, margin: 0 }}>Krish</h2>
        <p style={{ color: COLORS.gold, fontSize: 13, margin: "4px 0 0", fontStyle: "italic" }}>
          {lang === "en" ? "Art Therapy Designer · Circle Founder" : "艺术疗愈设计师 · Circle创始人"}
        </p>
      </div>

      {/* My Pets */}
      <div style={{
        borderRadius: 16, padding: "16px", marginBottom: 16,
        background: COLORS.cardBg, border: `1px solid ${COLORS.cardBorder}`,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ color: COLORS.softWhite, fontSize: 16, fontWeight: 600, margin: 0 }}>{t.myPets}</h3>
          <button onClick={() => setShowAddPet(!showAddPet)} style={{
            padding: "6px 14px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 600,
            border: `1px solid ${COLORS.gold}66`, background: "transparent", color: COLORS.gold,
          }}>+ {t.addPet}</button>
        </div>

        {pets.map((pet, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 12, padding: "10px 0",
            borderTop: i > 0 ? `1px solid ${COLORS.cardBorder}` : "none",
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: `${COLORS.healingBlue}22`, border: `1px solid ${COLORS.healingBlue}33`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
            }}>🐕</div>
            <div>
              <p style={{ color: COLORS.softWhite, fontSize: 15, fontWeight: 600, margin: 0 }}>{pet.name}</p>
              <p style={{ color: COLORS.muted, fontSize: 12, margin: "2px 0 0" }}>{pet.breed} · {pet.age} {lang === "en" ? "years" : "岁"}</p>
            </div>
          </div>
        ))}

        {showAddPet && (
          <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            <input placeholder={t.petName} value={newPet.name} onChange={e => setNewPet({ ...newPet, name: e.target.value })}
              style={{ padding: "12px 14px", borderRadius: 10, border: `1px solid ${COLORS.cardBorder}`, background: COLORS.navy, color: COLORS.softWhite, fontSize: 14, outline: "none" }} />
            <input placeholder={t.petBreed} value={newPet.breed} onChange={e => setNewPet({ ...newPet, breed: e.target.value })}
              style={{ padding: "12px 14px", borderRadius: 10, border: `1px solid ${COLORS.cardBorder}`, background: COLORS.navy, color: COLORS.softWhite, fontSize: 14, outline: "none" }} />
            <input placeholder={t.petAge} value={newPet.age} onChange={e => setNewPet({ ...newPet, age: e.target.value })}
              style={{ padding: "12px 14px", borderRadius: 10, border: `1px solid ${COLORS.cardBorder}`, background: COLORS.navy, color: COLORS.softWhite, fontSize: 14, outline: "none" }} />
            <button onClick={addPet} style={{
              padding: "12px", borderRadius: 10, border: "none", cursor: "pointer",
              background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.brightGold})`,
              color: COLORS.deepNavy, fontWeight: 700, fontSize: 14,
            }}>{t.save}</button>
          </div>
        )}
      </div>

      {/* Settings */}
      <div style={{
        borderRadius: 16, padding: "4px 0", marginBottom: 16,
        background: COLORS.cardBg, border: `1px solid ${COLORS.cardBorder}`,
      }}>
        <h3 style={{ color: COLORS.softWhite, fontSize: 16, fontWeight: 600, margin: 0, padding: "12px 16px" }}>{t.settings}</h3>

        {/* Language toggle */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "14px 16px", borderTop: `1px solid ${COLORS.cardBorder}`,
        }}>
          <span style={{ color: COLORS.mutedLight, fontSize: 14 }}>{t.language}</span>
          <div style={{ display: "flex", gap: 4 }}>
            {["en", "zh"].map(l => (
              <button key={l} onClick={() => setLang(l)} style={{
                padding: "6px 14px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 600,
                border: lang === l ? "none" : `1px solid ${COLORS.cardBorder}`,
                background: lang === l ? COLORS.gold : "transparent",
                color: lang === l ? COLORS.deepNavy : COLORS.muted,
                transition: "all 0.2s",
              }}>{l === "en" ? "EN" : "中文"}</button>
            ))}
          </div>
        </div>

        {[t.notifications, t.darkMode, t.about].map((item, i) => (
          <div key={i} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "14px 16px", borderTop: `1px solid ${COLORS.cardBorder}`,
          }}>
            <span style={{ color: COLORS.mutedLight, fontSize: 14 }}>{item}</span>
            <span style={{ color: COLORS.muted, fontSize: 14 }}>→</span>
          </div>
        ))}
      </div>

      <p style={{ textAlign: "center", color: COLORS.muted, fontSize: 12 }}>
        Solitude Circle {t.version} · Made with 💙
      </p>
    </div>
  );
};

// ============================================================
// MAIN APP
// ============================================================

export default function SolitudeCircleApp() {
  const [screen, setScreen] = useState("onboarding"); // onboarding, login, main
  const [tab, setTab] = useState("home");
  const [lang, setLang] = useState("en");

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "#080E18",
      padding: "20px",
    }}>
      <Head>
        <title>Solitude Circle — 孤独经济小狗社圈</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="description" content="We are each other's companions. Premium pet collar brand connecting dog lovers through art therapy and community." />
        <meta name="theme-color" content="#0A1628" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>◎</text></svg>" />
      </Head>
      <style>{`
        @keyframes nfcRipple {
          0% { transform: scale(0.8); opacity: 0.6; }
          100% { transform: scale(1.3); opacity: 0; }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes pulseRing1 {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(3px); }
        }
        @keyframes pulseRing2 {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-3px); }
        }
        input::placeholder { color: ${COLORS.muted}; }
        ::-webkit-scrollbar { width: 0; }
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
      `}</style>

      <PhoneFrame>
        {screen === "onboarding" && (
          <OnboardingScreen lang={lang} onComplete={() => setScreen("login")} />
        )}
        {screen === "login" && (
          <LoginScreen lang={lang} onLogin={() => setScreen("main")} />
        )}
        {screen === "main" && (
          <>
            {tab === "home" && <HomeScreen lang={lang} />}
            {tab === "community" && <CommunityScreen lang={lang} />}
            {tab === "nfc" && <NFCScreen lang={lang} />}
            {tab === "profile" && <ProfileScreen lang={lang} setLang={setLang} />}
            <TabBar active={tab} onChange={setTab} lang={lang} />
          </>
        )}
      </PhoneFrame>
    </div>
  );
}
