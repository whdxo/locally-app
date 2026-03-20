export type Language = "ko" | "en" | "ja" | "zh";

export const languageNames: Record<Language, string> = {
  ko: "한국어",
  en: "English",
  ja: "日本語",
  zh: "中文",
};

export const languageFlags: Record<Language, string> = {
  ko: "🇰🇷",
  en: "🇺🇸",
  ja: "🇯🇵",
  zh: "🇨🇳",
};

export interface Translations {
  // Common
  appName: string;
  tagline: string;

  // Nav
  navHome: string;
  navExplore: string;
  navSubmit: string;
  navSaved: string;
  navEmergency: string;

  // Home
  homeSeasonBanner: string;
  homeSeasonSub: string;
  homeSituationTitle: string;
  homeSituationSub: string;
  homeCategoryAll: string;
  homeCategoryTransport: string;
  homeCategoryFood: string;
  homeCategoryEtiquette: string;
  homeCategoryEmergency: string;
  homeCategoryMoney: string;
  homeLatestTips: string;

  // Situations page
  sitTitle: string;
  sitSub: string;
  sitRestaurant: string;
  sitSubway: string;
  sitConvenience: string;
  sitConvenienceSub: string;
  sitPharmacy: string;
  sitTaxi: string;
  sitNorebang: string;
  sitAtm: string;
  sitAccommodation: string;
  sitAccommodationSub: string;
  sitAiTitle: string;
  sitAiDesc: string;
  sitAiCta: string;

  // Card
  cardAiBadge: string;
  cardCulturalNote: string;
  cardSaves: string;
  cardShare: string;
  cardRelated: string;
  cardOriginal: string;
  cardTranslation: string;
  cardVerified: string;
  cardFresh: string;
  cardSeeInLang: string;

  // Submit
  submitTitle: string;
  submitStep1: string;
  submitStep2: string;
  submitStep3: string;
  submitCategoryQ: string;
  submitPhotoLabel: string;
  submitPhotoHint: string;
  submitTextLabel: string;
  submitTextPlaceholder: string;
  submitLocationLabel: string;
  submitNextBtn: string;
  submitPreviewBtn: string;
  submitEditBtn: string;
  submitPublishBtn: string;
  submitAiPreviewTitle: string;
  submitAiPreviewSub: string;
  submitCancel: string;
  submitBack: string;

  // Emergency
  emergencyTitle: string;
  emergencyNumbers: string;
  emergencyPhrases: string;
  emergencyLocation: string;
  emergencyOffline: string;
  emergencyPolice: string;
  emergencyFire: string;
  emergencyMedical: string;
  emergencySeoul: string;
  emergencyHelp: string;
  emergencyEnglish: string;
  emergencyHospital: string;
  emergencyLocationCopy: string;

  // Onboarding
  onboardingTitle: string;
  onboardingSub: string;
  onboardingLangLabel: string;
  onboardingStart: string;

  // AI Guide
  aiGuideTitle: string;
  aiGuideDesc: string;
  aiGuideCta: string;
}

const ko: Translations = {
  appName: "Locally",
  tagline: "경험을 번역합니다",
  navHome: "홈",
  navExplore: "탐색",
  navSubmit: "등록",
  navSaved: "저장",
  navEmergency: "긴급",
  homeSeasonBanner: "🌸 벚꽃 개화 D-3",
  homeSeasonSub: "피크닉 에티켓 보기 →",
  homeSituationTitle: "I'm at a...",
  homeSituationSub: "지금 상황에 맞는 꿀팁을 찾아요",
  homeCategoryAll: "전체",
  homeCategoryTransport: "교통",
  homeCategoryFood: "음식",
  homeCategoryEtiquette: "문화예절",
  homeCategoryEmergency: "긴급",
  homeCategoryMoney: "금융",
  homeLatestTips: "최신 꿀팁",
  sitTitle: "지금 상황에 맞는\n꿀팁을 찾아요",
  sitSub: "Find tips for your situation",
  sitRestaurant: "식당",
  sitSubway: "지하철",
  sitConvenience: "편의점",
  sitConvenienceSub: "Convenience\nStore",
  sitPharmacy: "약국",
  sitTaxi: "택시",
  sitNorebang: "노래방",
  sitAtm: "ATM",
  sitAccommodation: "숙소",
  sitAccommodationSub: "Accommodation",
  sitAiTitle: "Looking for something else?",
  sitAiDesc: "Ask our local AI about specific etiquette or hidden rules.",
  sitAiCta: "Ask AI Guide",
  cardAiBadge: "AI 번역됨",
  cardCulturalNote: "💡 문화 배경",
  cardSaves: "저장",
  cardShare: "공유",
  cardRelated: "관련 꿀팁",
  cardOriginal: "원문 (한국어)",
  cardTranslation: "AI 문화 번역",
  cardVerified: "✅ 아직 유효",
  cardFresh: "작성",
  cardSeeInLang: "다른 언어로 보기",
  submitTitle: "꿀팁 등록",
  submitStep1: "카테고리 선택",
  submitStep2: "내용 작성",
  submitStep3: "AI 번역 확인",
  submitCategoryQ: "어떤 종류의 꿀팁인가요?",
  submitPhotoLabel: "사진 추가 (선택)",
  submitPhotoHint: "📷 사진을 추가하면 더 많은 여행자에게 도움이 돼요",
  submitTextLabel: "꿀팁을 한국어로 작성해주세요",
  submitTextPlaceholder: "현지인만 아는 꿀팁을 자유롭게 적어주세요...",
  submitLocationLabel: "지역 태그",
  submitNextBtn: "다음 →",
  submitPreviewBtn: "AI 번역 미리보기 →",
  submitEditBtn: "수정하기",
  submitPublishBtn: "게시하기",
  submitAiPreviewTitle: "AI가 이렇게 번역했어요 ✨",
  submitAiPreviewSub: "번역이 어색하면 직접 수정할 수 있어요",
  submitCancel: "취소",
  submitBack: "← 이전",
  emergencyTitle: "긴급 정보",
  emergencyNumbers: "📞 긴급 전화번호",
  emergencyPhrases: "🗣 도움 요청 표현",
  emergencyLocation: "📍 현재 위치 공유",
  emergencyOffline: "⚡ 오프라인에서도 사용 가능",
  emergencyPolice: "경찰",
  emergencyFire: "소방/응급",
  emergencyMedical: "외국인 의료 상담",
  emergencySeoul: "다산콜 (서울)",
  emergencyHelp: "도와주세요",
  emergencyEnglish: "영어 하세요?",
  emergencyHospital: "병원 어디예요?",
  emergencyLocationCopy: "내 위치 링크 복사하기",
  onboardingTitle: "현지인만 아는 한국을\n당신 언어로 만나세요",
  onboardingSub: "Experience Korea like a local",
  onboardingLangLabel: "언어를 선택해주세요",
  onboardingStart: "시작하기 →",
  aiGuideTitle: "Looking for something else?",
  aiGuideDesc: "Ask our local AI about specific etiquette or hidden rules.",
  aiGuideCta: "Ask AI Guide →",
};

const en: Translations = {
  appName: "Locally",
  tagline: "Translate experiences",
  navHome: "Home",
  navExplore: "Explore",
  navSubmit: "Submit",
  navSaved: "Saved",
  navEmergency: "Emergency",
  homeSeasonBanner: "🌸 Cherry Blossoms in 3 Days",
  homeSeasonSub: "Picnic etiquette guide →",
  homeSituationTitle: "I'm at a...",
  homeSituationSub: "Find tips for your situation",
  homeCategoryAll: "All",
  homeCategoryTransport: "Transport",
  homeCategoryFood: "Food",
  homeCategoryEtiquette: "Etiquette",
  homeCategoryEmergency: "Emergency",
  homeCategoryMoney: "Money",
  homeLatestTips: "Latest Tips",
  sitTitle: "Find tips for\nyour situation",
  sitSub: "지금 상황에 맞는 꿀팁을 찾아요",
  sitRestaurant: "Restaurant",
  sitSubway: "Subway",
  sitConvenience: "Convenience",
  sitConvenienceSub: "Convenience\nStore",
  sitPharmacy: "Pharmacy",
  sitTaxi: "Taxi",
  sitNorebang: "Norebang",
  sitAtm: "ATM",
  sitAccommodation: "Hotel",
  sitAccommodationSub: "Accommodation",
  sitAiTitle: "Looking for something else?",
  sitAiDesc: "Ask our local AI about specific etiquette or hidden rules.",
  sitAiCta: "Ask AI Guide",
  cardAiBadge: "AI Translated",
  cardCulturalNote: "💡 Cultural Note",
  cardSaves: "saves",
  cardShare: "Share",
  cardRelated: "Related Tips",
  cardOriginal: "Original (Korean)",
  cardTranslation: "AI Cultural Translation",
  cardVerified: "✅ Still valid",
  cardFresh: "posted",
  cardSeeInLang: "See in another language",
  submitTitle: "Share a Tip",
  submitStep1: "Choose Category",
  submitStep2: "Write Tip",
  submitStep3: "AI Preview",
  submitCategoryQ: "What kind of tip is this?",
  submitPhotoLabel: "Add Photo (optional)",
  submitPhotoHint: "📷 A photo helps more travelers understand",
  submitTextLabel: "Write your tip in Korean",
  submitTextPlaceholder: "Share what only locals know...",
  submitLocationLabel: "Location tag",
  submitNextBtn: "Next →",
  submitPreviewBtn: "Preview AI Translation →",
  submitEditBtn: "Edit",
  submitPublishBtn: "Publish",
  submitAiPreviewTitle: "AI translated your tip ✨",
  submitAiPreviewSub: "You can edit if the translation feels off",
  submitCancel: "Cancel",
  submitBack: "← Back",
  emergencyTitle: "Emergency Info",
  emergencyNumbers: "📞 Emergency Numbers",
  emergencyPhrases: "🗣 Help Phrases",
  emergencyLocation: "📍 Share Your Location",
  emergencyOffline: "⚡ Works offline",
  emergencyPolice: "Police",
  emergencyFire: "Fire / EMS",
  emergencyMedical: "Foreign Medical",
  emergencySeoul: "Seoul Helpline",
  emergencyHelp: "Please help me",
  emergencyEnglish: "Do you speak English?",
  emergencyHospital: "Where is the hospital?",
  emergencyLocationCopy: "Copy my location link",
  onboardingTitle: "Experience Korea\nlike a local",
  onboardingSub: "현지인만 아는 한국을 당신 언어로",
  onboardingLangLabel: "Choose your language",
  onboardingStart: "Get Started →",
  aiGuideTitle: "Looking for something else?",
  aiGuideDesc: "Ask our local AI about specific etiquette or hidden rules.",
  aiGuideCta: "Ask AI Guide →",
};

const ja: Translations = {
  appName: "Locally",
  tagline: "体験を翻訳する",
  navHome: "ホーム",
  navExplore: "探索",
  navSubmit: "投稿",
  navSaved: "保存",
  navEmergency: "緊急",
  homeSeasonBanner: "🌸 桜開花まで3日",
  homeSeasonSub: "ピクニックマナーを見る →",
  homeSituationTitle: "今いる場所は...",
  homeSituationSub: "状況に合ったヒントを探そう",
  homeCategoryAll: "すべて",
  homeCategoryTransport: "交通",
  homeCategoryFood: "食事",
  homeCategoryEtiquette: "マナー",
  homeCategoryEmergency: "緊急",
  homeCategoryMoney: "お金",
  homeLatestTips: "最新のヒント",
  sitTitle: "状況に合った\nヒントを探そう",
  sitSub: "Find tips for your situation",
  sitRestaurant: "レストラン",
  sitSubway: "地下鉄",
  sitConvenience: "コンビニ",
  sitConvenienceSub: "Convenience\nStore",
  sitPharmacy: "薬局",
  sitTaxi: "タクシー",
  sitNorebang: "ノレバン",
  sitAtm: "ATM",
  sitAccommodation: "宿泊",
  sitAccommodationSub: "Accommodation",
  sitAiTitle: "他に探していますか?",
  sitAiDesc: "特定のマナーや隠れたルールについてAIに質問できます。",
  sitAiCta: "AIガイドに聞く",
  cardAiBadge: "AI翻訳済",
  cardCulturalNote: "💡 文化的背景",
  cardSaves: "保存",
  cardShare: "シェア",
  cardRelated: "関連ヒント",
  cardOriginal: "原文（韓国語）",
  cardTranslation: "AI文化翻訳",
  cardVerified: "✅ まだ有効",
  cardFresh: "投稿",
  cardSeeInLang: "他の言語で見る",
  submitTitle: "ヒントを投稿",
  submitStep1: "カテゴリ選択",
  submitStep2: "内容を書く",
  submitStep3: "AI確認",
  submitCategoryQ: "どんなヒントですか?",
  submitPhotoLabel: "写真を追加（任意）",
  submitPhotoHint: "📷 写真があると旅行者に伝わりやすいです",
  submitTextLabel: "韓国語でヒントを書いてください",
  submitTextPlaceholder: "地元民だけが知ることを共有してください...",
  submitLocationLabel: "地域タグ",
  submitNextBtn: "次へ →",
  submitPreviewBtn: "AI翻訳をプレビュー →",
  submitEditBtn: "修正する",
  submitPublishBtn: "投稿する",
  submitAiPreviewTitle: "AIが翻訳しました ✨",
  submitAiPreviewSub: "翻訳が不自然な場合は直接修正できます",
  submitCancel: "キャンセル",
  submitBack: "← 戻る",
  emergencyTitle: "緊急情報",
  emergencyNumbers: "📞 緊急電話番号",
  emergencyPhrases: "🗣 助けを求める表現",
  emergencyLocation: "📍 現在地を共有",
  emergencyOffline: "⚡ オフラインでも使用可能",
  emergencyPolice: "警察",
  emergencyFire: "消防/救急",
  emergencyMedical: "外国人医療相談",
  emergencySeoul: "ソウル相談センター",
  emergencyHelp: "助けてください",
  emergencyEnglish: "英語を話せますか?",
  emergencyHospital: "病院はどこですか?",
  emergencyLocationCopy: "現在地リンクをコピー",
  onboardingTitle: "地元民だけが知る韓国を\nあなたの言語で",
  onboardingSub: "Experience Korea like a local",
  onboardingLangLabel: "言語を選択してください",
  onboardingStart: "始める →",
  aiGuideTitle: "他に探していますか?",
  aiGuideDesc: "特定のマナーや隠れたルールについてAIに質問できます。",
  aiGuideCta: "AIガイドに聞く →",
};

const zh: Translations = {
  appName: "Locally",
  tagline: "翻译体验",
  navHome: "首页",
  navExplore: "探索",
  navSubmit: "投稿",
  navSaved: "收藏",
  navEmergency: "紧急",
  homeSeasonBanner: "🌸 樱花开放倒计时3天",
  homeSeasonSub: "野餐礼仪指南 →",
  homeSituationTitle: "我在...",
  homeSituationSub: "找到适合您情况的小贴士",
  homeCategoryAll: "全部",
  homeCategoryTransport: "交通",
  homeCategoryFood: "餐饮",
  homeCategoryEtiquette: "礼仪",
  homeCategoryEmergency: "紧急",
  homeCategoryMoney: "金融",
  homeLatestTips: "最新贴士",
  sitTitle: "找到适合\n您情况的贴士",
  sitSub: "Find tips for your situation",
  sitRestaurant: "餐厅",
  sitSubway: "地铁",
  sitConvenience: "便利店",
  sitConvenienceSub: "Convenience\nStore",
  sitPharmacy: "药店",
  sitTaxi: "出租车",
  sitNorebang: "KTV",
  sitAtm: "ATM",
  sitAccommodation: "住宿",
  sitAccommodationSub: "Accommodation",
  sitAiTitle: "还在找别的吗?",
  sitAiDesc: "向我们的本地AI询问特定礼仪或隐藏规则。",
  sitAiCta: "问AI向导",
  cardAiBadge: "AI翻译",
  cardCulturalNote: "💡 文化背景",
  cardSaves: "收藏",
  cardShare: "分享",
  cardRelated: "相关贴士",
  cardOriginal: "原文（韩语）",
  cardTranslation: "AI文化翻译",
  cardVerified: "✅ 仍然有效",
  cardFresh: "发布",
  cardSeeInLang: "用其他语言查看",
  submitTitle: "分享贴士",
  submitStep1: "选择分类",
  submitStep2: "写内容",
  submitStep3: "AI预览",
  submitCategoryQ: "这是什么类型的贴士?",
  submitPhotoLabel: "添加照片（可选）",
  submitPhotoHint: "📷 添加照片可以帮助更多旅行者理解",
  submitTextLabel: "请用韩语写贴士",
  submitTextPlaceholder: "分享只有本地人才知道的东西...",
  submitLocationLabel: "位置标签",
  submitNextBtn: "下一步 →",
  submitPreviewBtn: "预览AI翻译 →",
  submitEditBtn: "修改",
  submitPublishBtn: "发布",
  submitAiPreviewTitle: "AI翻译完成 ✨",
  submitAiPreviewSub: "如果翻译不自然，可以直接修改",
  submitCancel: "取消",
  submitBack: "← 返回",
  emergencyTitle: "紧急信息",
  emergencyNumbers: "📞 紧急电话",
  emergencyPhrases: "🗣 求助用语",
  emergencyLocation: "📍 分享位置",
  emergencyOffline: "⚡ 支持离线使用",
  emergencyPolice: "警察",
  emergencyFire: "消防/急救",
  emergencyMedical: "外国人医疗咨询",
  emergencySeoul: "首尔市民热线",
  emergencyHelp: "请帮助我",
  emergencyEnglish: "您会说英语吗?",
  emergencyHospital: "医院在哪里?",
  emergencyLocationCopy: "复制我的位置链接",
  onboardingTitle: "用您的语言体验\n只有本地人知道的韩国",
  onboardingSub: "Experience Korea like a local",
  onboardingLangLabel: "请选择语言",
  onboardingStart: "开始 →",
  aiGuideTitle: "还在找别的吗?",
  aiGuideDesc: "向我们的本地AI询问特定礼仪或隐藏规则。",
  aiGuideCta: "问AI向导 →",
};

export const translations: Record<Language, Translations> = { ko, en, ja, zh };
