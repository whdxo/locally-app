export type Category = "transport" | "food" | "etiquette" | "emergency" | "money";

export interface TipTranslation {
  title: string;
  body: string;
  culturalNote: string;
}

export interface Tip {
  id: string;
  category: Category;
  categoryLabel: { ko: string; en: string; ja: string; zh: string };
  location: string;
  authorName: string;
  authorArea: string;
  isVerified: boolean;
  postedDaysAgo: number;
  saves: number;
  emoji: string;
  imageUrl?: string;
  original: string; // Korean original
  translations: {
    en: TipTranslation;
    ja: TipTranslation;
    zh: TipTranslation;
  };
  tags: string[];
  situationKey?: string; // links to situation card
}

export const tips: Tip[] = [
  {
    id: "tip-001",
    category: "transport",
    categoryLabel: { ko: "교통", en: "Transport", ja: "交通", zh: "交通" },
    location: "서울 전체",
    authorName: "김민준",
    authorArea: "서울 · 마포구",
    isVerified: true,
    postedDaysAgo: 3,
    saves: 247,
    emoji: "🚇",
    situationKey: "subway",
    original:
      "서울 지하철에서 T머니를 충전할 때는 역 안에 있는 편의점(GS25, CU, 세븐일레븐)이 창구보다 훨씬 빠릅니다. 앱카드로도 충전이 가능하며, T머니 잔액은 버스·지하철 모두에서 그대로 사용 가능합니다. 잔액이 없어도 출구 게이트에서 500원 마이너스로 한 번은 통과할 수 있어요!",
    translations: {
      en: {
        title: "T-money Top-up Guide",
        body: "The fastest way to top up your T-money in Seoul is at convenience stores inside subway stations (GS25, CU, 7-Eleven) — much faster than ticket windows. You can also charge via banking apps. T-money works on both subway and buses.",
        culturalNote:
          "T-money is Korea's universal transit card, but locals use it for more than transit — you can pay at convenience stores, taxis, and even some street stalls. If your balance hits zero, Seoul's subway gates let you exit once with a -500 won balance. You won't get trapped!",
      },
      ja: {
        title: "T-moneyのチャージ方法",
        body: "ソウルの地下鉄でT-moneyをチャージする最速の方法は、駅構内のコンビニ（GS25、CU、セブンイレブン）です。窓口より格段に速いです。バンキングアプリでも充電できます。T-moneyは地下鉄とバスの両方で使えます。",
        culturalNote:
          "T-moneyは韓国の交通カードですが、コンビニ、タクシー、一部の屋台でも使えます。残高がゼロになっても、ソウルの地下鉄の改札口は-500ウォンで一度出ることができます。",
      },
      zh: {
        title: "T-money充值指南",
        body: "在首尔地铁充值T-money最快的方式是在站内便利店（GS25、CU、7-11）充值，比窗口快得多。也可以通过银行APP充值。T-money在地铁和公交车上都可以使用。",
        culturalNote:
          "T-money是韩国的交通卡，但不仅限于交通——便利店、出租车，甚至一些街边摊都可以使用。如果余额为零，首尔地铁闸机允许你以-500韩元余额出站一次。",
      },
    },
    tags: ["서울", "교통", "지하철", "T머니"],
  },
  {
    id: "tip-002",
    category: "etiquette",
    categoryLabel: { ko: "문화예절", en: "Etiquette", ja: "マナー", zh: "礼仪" },
    location: "한국 전체",
    authorName: "이수진",
    authorArea: "서울 · 강남구",
    isVerified: true,
    postedDaysAgo: 7,
    saves: 412,
    emoji: "🙏",
    original:
      "한국에서는 물건을 주고받을 때 두 손을 쓰거나, 한 손으로 줄 때는 다른 손을 팔목 아래에 받쳐주는 게 예의입니다. 특히 연장자나 처음 만난 분께 물건이나 명함, 음식, 음료를 드릴 때 꼭 지켜주세요. 한 손만 쓰면 무례하게 보일 수 있어요.",
    translations: {
      en: {
        title: "The Two-Hands Rule",
        body: "In Korea, always use both hands (or support your right wrist with your left hand) when giving or receiving objects — especially to elders, new acquaintances, or anyone in a formal setting. This applies to business cards, food, drinks, and gifts.",
        culturalNote:
          "This gesture comes from Confucian-influenced Korean culture, where showing effort and respect through body language is deeply important. Using just one hand can come across as careless or rude, even if unintentional. When in doubt, two hands = always safe.",
      },
      ja: {
        title: "両手で渡す・受け取るルール",
        body: "韓国では、物を渡したり受け取ったりする際は両手を使うか、右手で渡す場合は左手で右手首を支えることが礼儀です。目上の方や初対面の方への名刺、食べ物、飲み物、プレゼントには特に注意しましょう。",
        culturalNote:
          "このジェスチャーは儒教の影響を受けた韓国文化から来ており、ボディランゲージで敬意を示すことが重要視されています。片手だけを使うと、意図せず失礼に見えることがあります。",
      },
      zh: {
        title: "双手递接礼仪",
        body: "在韩国，递送或接收物品时要用双手，或者用右手递送时左手托住右手腕，以示尊重——尤其是对长辈、初识者或正式场合。这适用于名片、食物、饮料和礼品。",
        culturalNote:
          "这个手势来自受儒家思想影响的韩国文化，通过肢体语言表达尊重非常重要。只用一只手可能会被视为粗心或无礼，即使并非有意。",
      },
    },
    tags: ["예절", "문화", "한국"],
  },
  {
    id: "tip-003",
    category: "food",
    categoryLabel: { ko: "음식", en: "Food", ja: "食事", zh: "餐饮" },
    location: "서울 전체",
    authorName: "박준영",
    authorArea: "서울 · 종로구",
    isVerified: false,
    postedDaysAgo: 1,
    saves: 89,
    emoji: "🍜",
    situationKey: "restaurant",
    original:
      "한국 식당에서 반찬은 무료로 무한 리필이 됩니다! 'Here, More please' 가 아니라 그냥 빈 그릇을 종업원에게 보여주면 가져다 줘요. 아니면 '이거 더 주세요'라고 하면 됩니다. 처음엔 어색하지만 당연한 문화예요.",
    translations: {
      en: {
        title: "Free Unlimited Side Dishes (Banchan)",
        body: "In Korean restaurants, the small side dishes (banchan) are free and can be refilled unlimited times. Just show the empty bowl to the server or say '이거 더 주세요' (i-geo deo ju-se-yo = 'more of this please'). No extra charge!",
        culturalNote:
          "Banchan (반찬) isn't just garnish — it's the heart of a Korean meal. The variety and generosity of banchan is a sign of hospitality. Locals think nothing of asking for refills multiple times. In fact, not refilling is wasting the restaurant's hospitality.",
      },
      ja: {
        title: "おかず（パンチャン）は無料で何度でも",
        body: "韓国のレストランでは、小皿料理（パンチャン）は無料で何度でもおかわりできます。空の皿をスタッフに見せるか、「이거 더 주세요」（イゴ トー ジュセヨ＝これをもっとください）と言うだけでOK。追加料金はありません！",
        culturalNote:
          "パンチャン（반찬）は単なる付け合わせではなく、韓国の食事の核心です。何度もおかわりを頼むのは当たり前のことで、むしろ頼まないほうがもったいないです。",
      },
      zh: {
        title: "小菜（泡菜等）免费无限续",
        body: "在韩国餐厅，小菜（banchan）是免费的，可以无限续加！只需将空碗展示给服务员，或说「이거 더 주세요」（发音：이거 더 주세요，意为「请再给我一些这个」）即可。不收额外费用！",
        culturalNote:
          "小菜（반찬）不仅仅是配菜——它是韩国饮食的核心。多次续加是完全正常的，甚至不续加才是浪费餐厅的好意。",
      },
    },
    tags: ["식당", "음식", "반찬", "문화"],
  },
  {
    id: "tip-004",
    category: "money",
    categoryLabel: { ko: "금융", en: "Money", ja: "お金", zh: "金融" },
    location: "서울 전체",
    authorName: "최지아",
    authorArea: "서울 · 중구",
    isVerified: true,
    postedDaysAgo: 5,
    saves: 183,
    emoji: "🏧",
    situationKey: "atm",
    original:
      "한국에서 외국 카드로 현금을 인출하려면 7-Eleven 편의점 ATM이 제일 편합니다. 외국 카드 수수료가 상대적으로 낮고, 영어 지원이 됩니다. 우체국 ATM도 외국 카드 지원이 잘 됩니다. 공항 환전소는 시내보다 환율이 좋지 않으니 급하지 않으면 명동 환전소를 이용하세요.",
    translations: {
      en: {
        title: "Best ATMs & Currency Exchange",
        body: "For cash withdrawal with foreign cards, 7-Eleven ATMs are your best bet — lower fees and full English interface. Korea Post (우체국) ATMs also work well with foreign cards. Avoid airport currency exchange — rates are poor. Myeongdong has the best exchange rates in Seoul.",
        culturalNote:
          "Korea is rapidly going cashless, but some traditional markets (like Gwangjang Market) and street food stalls still prefer cash. Locals usually carry minimal cash and pay by card or phone (KakaoPay, Samsung Pay). Having 50,000–100,000 won cash is enough for most trips.",
      },
      ja: {
        title: "ATMと両替のベスト方法",
        body: "外国カードで現金を引き出すなら、セブンイレブンのATMが最適です——手数料が低く、英語インターフェース対応。郵便局（우체국）のATMも外国カードに対応しています。空港の両替所は避けましょう——レートが悪いです。ソウルで最高のレートは明洞です。",
        culturalNote:
          "韓国はキャッシュレス化が急速に進んでいますが、広蔵市場などの伝統市場や屋台では現金を好む場合があります。5万〜10万ウォンの現金があれば大抵の旅行には十分です。",
      },
      zh: {
        title: "最佳ATM和换汇攻略",
        body: "用外国卡取现金，7-11便利店的ATM是最佳选择——手续费较低，支持英文界面。韩国邮政（우체국）ATM也支持外国卡。避免在机场换汇——汇率较差。首尔最好的汇率在明洞。",
        culturalNote:
          "韩国正在快速走向无现金，但广藏市场等传统市场和路边摊仍然偏好现金。准备5万到10万韩元现金对大多数旅行来说就足够了。",
      },
    },
    tags: ["ATM", "환전", "현금", "서울"],
  },
  {
    id: "tip-005",
    category: "food",
    categoryLabel: { ko: "음식", en: "Food", ja: "食事", zh: "餐饮" },
    location: "서울 홍대",
    authorName: "정다은",
    authorArea: "서울 · 마포구",
    isVerified: true,
    postedDaysAgo: 2,
    saves: 156,
    emoji: "🍺",
    situationKey: "restaurant",
    original:
      "한국 식당에서는 보통 테이블에 물이 없으면 셀프바에서 직접 가져오면 됩니다. 냉수기나 보리차 통이 있는 경우가 많아요. 요즘 많은 식당들이 키오스크로만 주문을 받기도 하니 당황하지 마세요. 번호표를 뽑고 대기하는 게 기본 에티켓입니다.",
    translations: {
      en: {
        title: "Self-Service Water & Kiosk Ordering",
        body: "In many Korean restaurants, water is self-serve — look for a cold water dispenser or a jug of barley tea (보리차, bori-cha) at a self-service station. Many restaurants now use kiosk ordering only — don't be surprised! Take a number ticket and wait your turn; cutting in line is a big no.",
        culturalNote:
          "Barley tea (보리차) is Korea's default table drink — it's free, slightly nutty-tasting, and served cold or hot. It's not just water, it's a cultural staple. Also, restaurant staff won't hover at your table; use the call button (호출 버튼) or say '저기요!' (jeo-gi-yo) to get attention.",
      },
      ja: {
        title: "セルフサービスのお水とキオスク注文",
        body: "多くの韓国のレストランでは、お水はセルフサービスです。冷水機やセルフサービスコーナーに麦茶（보리차、ボリチャ）のポットがあることが多いです。最近はキオスクのみでの注文が増えています。整理券を取って順番を待つのが基本マナーです。",
        culturalNote:
          "麦茶（보리차）は韓国の基本的なテーブルドリンクで、無料で少し香ばしい味がします。冷たくも温かくも出されます。スタッフを呼ぶには呼び出しボタンか「저기요！」（ジョギヨ）と言いましょう。",
      },
      zh: {
        title: "自助取水和点餐机",
        body: "在许多韩国餐厅，水是自助的——在自助区寻找冷水机或大麦茶（보리차）壶。很多餐厅现在只用点餐机——别感到惊讶！取号等候是基本礼仪。",
        culturalNote:
          "大麦茶（보리차）是韩国餐桌上的标配饮品，免费提供，略带坚果香味，可冷可热。餐厅服务员不会主动守在桌旁，用呼叫按钮或喊「저기요！」（저기요）来叫服务员。",
      },
    },
    tags: ["식당", "물", "키오스크", "홍대"],
  },
  {
    id: "tip-006",
    category: "transport",
    categoryLabel: { ko: "교통", en: "Transport", ja: "交通", zh: "交通" },
    location: "서울 전체",
    authorName: "한승우",
    authorArea: "서울 · 송파구",
    isVerified: true,
    postedDaysAgo: 10,
    saves: 321,
    emoji: "🚕",
    situationKey: "taxi",
    original:
      "서울에서 택시를 탈 때 카카오T 앱을 사용하면 영어로도 목적지를 입력할 수 있고, 예상 요금도 미리 알 수 있어요. 일반 택시는 미터기 사용이 의무라 바가지요금이 없습니다. 자정 이후에는 심야 할증이 붙어서 요금이 20% 더 비싸요.",
    translations: {
      en: {
        title: "Taking Taxis in Seoul",
        body: "Use the Kakao T app for taxis in Seoul — you can input destinations in English and see estimated fares upfront. All regular taxis are metered by law, so no price gouging. After midnight, a 20% late-night surcharge applies.",
        culturalNote:
          "Seoul taxis are generally safe and reliable. The color indicates the type: orange/silver = regular, black = premium (kakao black). If a driver refuses to take you (by destination or nationality), you can report them. It's illegal to refuse a passenger. Tipping is not customary in Korea.",
      },
      ja: {
        title: "ソウルでのタクシーの乗り方",
        body: "ソウルでのタクシーにはKakao Tアプリを使いましょう——英語で目的地を入力でき、事前に予想料金がわかります。一般タクシーはメーター使用が法律で義務付けられているので、ぼったくりはありません。深夜0時以降は20%の深夜割増料金がかかります。",
        culturalNote:
          "ソウルのタクシーは一般的に安全で信頼できます。色でタイプがわかります：オレンジ/シルバー=一般、黒=プレミアム。目的地や国籍を理由に乗車拒否された場合は通報できます。チップは韓国では不要です。",
      },
      zh: {
        title: "首尔打车指南",
        body: "在首尔打车，使用Kakao T应用——可以用英文输入目的地，并提前查看预估价格。所有普通出租车都依法使用计价器，不会宰客。午夜之后会增加20%的夜间附加费。",
        culturalNote:
          "首尔的出租车通常安全可靠。颜色代表类型：橙色/银色=普通，黑色=高档（kakao black）。如果司机以目的地或国籍为由拒载，可以举报——这是违法的。在韩国不需要给小费。",
      },
    },
    tags: ["택시", "카카오T", "교통", "서울"],
  },
];

export function getTipById(id: string): Tip | undefined {
  return tips.find((t) => t.id === id);
}

export function getTipsByCategory(category: Category): Tip[] {
  return tips.filter((t) => t.category === category);
}

export function getTipsBySituation(situationKey: string): Tip[] {
  return tips.filter((t) => t.situationKey === situationKey);
}
