const STORAGE_KEY = "health-book-quality-records-v4";

const catalogSeeds = [
  {
    title: "控糖饮食与代谢健康",
    category: "慢病管理",
    price: 46.8,
    isbn: "978-7-0000-1001-8",
    publisher: "正规出版社 / 2025 版",
    scores: { authenticity: 88, printing: 84, evidence: 82, marketing: 18, sellerCredit: 86, photoFeedback: 79 },
    flags: ["出版社信息完整", "有买家实拍", "观点较主流"],
    note: "适合作为可购买样本继续跟踪，价格、装帧、出版社信息相对一致。",
  },
  {
    title: "七天逆转慢病秘方",
    category: "营销风险样本",
    platform: "拼多多",
    price: 8.9,
    publisher: "未标注",
    scores: { authenticity: 22, printing: 31, evidence: 18, marketing: 92, sellerCredit: 35, photoFeedback: 26 },
    flags: ["低价异常", "夸大疗效", "非主流理论", "无清晰实拍", "引流卖课/卖产品"],
    note: "标题承诺过强，内容可能服务于引流或产品销售，建议标记为高风险。",
  },
  {
    title: "营养学基础与膳食指南",
    category: "营养膳食",
    price: 72,
    isbn: "978-7-0000-3206-4",
    publisher: "医学类出版社 / 待核版次",
    scores: { authenticity: 76, printing: 70, evidence: 78, marketing: 26, sellerCredit: 68, photoFeedback: 54 },
    flags: ["需核对版次", "实拍不足"],
    note: "内容方向较稳，但购买前应核对 ISBN、出版社、版次和实拍内页。",
  },
  {
    title: "经络排毒养生全集",
    category: "营销风险样本",
    platform: "拼多多",
    price: 5.6,
    publisher: "未标注",
    scores: { authenticity: 28, printing: 24, evidence: 20, marketing: 76, sellerCredit: 42, photoFeedback: 20 },
    flags: ["疑似盗版", "印刷不清", "理论依据弱", "出版社信息缺失"],
    note: "价格和反馈同时异常，应优先拦截或要求补充实拍证据。",
  },
  ...[
    ["中国居民膳食指南（2022）", "营养膳食", 42, "中国营养学会编著 / 人民卫生出版社", ["权威指南", "出版社信息完整"]],
    ["中国居民膳食营养素参考摄入量", "营养膳食", 168, "中国营养学会编著 / 科学出版社或人民卫生出版社", ["工具书", "需核对版次"]],
    ["中国食物成分表", "营养膳食", 138, "北京大学医学出版社等版本", ["工具书", "需核对版次"]],
    ["营养与食品卫生学", "营养膳食", 78, "人民卫生出版社教材版本", ["教材", "需核对版次"]],
    ["公共营养师 基础知识", "营养膳食", 58, "职业培训教材版本", ["教材", "需核对版次"]],
    ["临床营养学", "营养膳食", 86, "人民卫生出版社等医学教材", ["教材", "专业书"]],
    ["运动营养学", "运动健身", 68, "体育类出版社版本", ["教材", "需核对版次"]],
    ["运动解剖学", "运动健身", 72, "高等教育或体育类出版社", ["教材", "专业书"]],
    ["运动生理学", "运动健身", 76, "体育类出版社版本", ["教材", "专业书"]],
    ["精准拉伸", "运动健身", 49, "运动康复类图书版本", ["实操图书", "需看实拍"]],
    ["力量训练基础", "运动健身", 88, "运动训练类图书版本", ["实操图书", "需核对译本"]],
    ["跑步圣经", "运动健身", 59, "跑步训练类图书版本", ["实操图书", "需核对译本"]],
    ["运动改造大脑", "运动健身", 49, "浙江人民出版社等版本", ["科普书", "观点较主流"]],
    ["睡眠革命", "睡眠管理", 45, "北京联合出版公司等版本", ["科普书", "需核对译本"]],
    ["为什么要睡觉", "睡眠管理", 59, "睡眠科学译著版本", ["科普书", "需核对译本"]],
    ["斯坦福高效睡眠法", "睡眠管理", 49, "文化发展出版社等版本", ["科普书", "需核对译本"]],
    ["睡眠的科学", "睡眠管理", 58, "睡眠科普译著版本", ["科普书", "需核对译本"]],
    ["高血压防治与自我管理", "慢病管理", 36, "医学科普类出版社版本", ["慢病管理", "需核对作者资质"]],
    ["糖尿病饮食与运动管理", "慢病管理", 42, "医学科普类出版社版本", ["慢病管理", "需核对作者资质"]],
    ["血脂异常防治与健康管理", "慢病管理", 39, "医学科普类出版社版本", ["慢病管理", "需核对作者资质"]],
    ["痛风饮食与生活管理", "慢病管理", 39, "医学科普类出版社版本", ["慢病管理", "需核对作者资质"]],
    ["脂肪肝防治与健康管理", "慢病管理", 36, "医学科普类出版社版本", ["慢病管理", "需核对作者资质"]],
    ["甲状腺疾病生活管理", "慢病管理", 45, "医学科普类出版社版本", ["慢病管理", "需核对作者资质"]],
    ["肠道健康与微生态", "营养膳食", 52, "医学科普类出版社版本", ["科普书", "需防营销"]],
    ["免疫力的真相", "公共卫生", 48, "健康科普类图书版本", ["科普书", "需防营销"]],
    ["疫苗与健康", "公共卫生", 42, "公共卫生科普版本", ["科普书", "观点较主流"]],
    ["传染病防控科普读本", "公共卫生", 36, "公共卫生科普版本", ["科普书", "出版社信息完整"]],
    ["急救手册", "急救安全", 68, "DK 或红十字相关版本", ["实操图书", "需核对版次"]],
    ["家庭急救指南", "急救安全", 38, "健康科普类出版社版本", ["实操图书", "需看实拍"]],
    ["默克家庭诊疗手册", "家庭医学", 168, "人民卫生出版社等版本", ["工具书", "需核对版次"]],
    ["DK家庭医生", "家庭医学", 128, "电子工业出版社等 DK 版本", ["工具书", "需核对译本"]],
    ["健康体检报告解读", "家庭医学", 45, "医学科普类出版社版本", ["实操图书", "需核对作者资质"]],
    ["药物常识与安全用药", "家庭医学", 42, "医学科普类出版社版本", ["安全用药", "观点较主流"]],
    ["只有医生知道", "女性健康", 49, "妇产科科普图书版本", ["科普书", "作者资质明确"]],
    ["海蒂怀孕大百科", "母婴健康", 88, "南海出版公司等版本", ["工具书", "需核对译本"]],
    ["协和专家孕产大百科", "母婴健康", 79, "妇产科科普图书版本", ["科普书", "作者资质明确"]],
    ["婴幼儿睡眠圣经", "母婴健康", 59, "育儿睡眠译著版本", ["科普书", "需核对译本"]],
    ["美国儿科学会育儿百科", "母婴健康", 98, "北京科学技术出版社等版本", ["工具书", "需核对译本"]],
    ["西尔斯亲密育儿百科", "母婴健康", 78, "育儿百科译著版本", ["工具书", "需核对译本"]],
    ["老年医学与健康管理", "老年健康", 68, "医学类出版社版本", ["专业书", "需核对版次"]],
    ["肌少症防治与营养运动", "老年健康", 45, "老年健康科普版本", ["慢病管理", "需核对作者资质"]],
    ["认知症照护指南", "老年健康", 56, "照护类图书版本", ["照护指南", "需核对版次"]],
    ["阿尔茨海默病照护手册", "老年健康", 48, "医学照护类版本", ["照护指南", "需核对作者资质"]],
    ["伯恩斯新情绪疗法", "心理健康", 88, "心理自助译著版本", ["心理健康", "需核对译本"]],
    ["蛤蟆先生去看心理医生", "心理健康", 42, "心理疗愈读物版本", ["心理健康", "通俗读物"]],
    ["认知行为疗法基础与应用", "心理健康", 68, "心理学专业出版社版本", ["专业书", "需核对版次"]],
    ["焦虑症与恐惧症手册", "心理健康", 79, "心理自助译著版本", ["心理健康", "需核对译本"]],
    ["正念的奇迹", "心理健康", 39, "心理与正念类版本", ["心理健康", "需防玄学营销"]],
    ["饮食术", "营养膳食", 52, "健康饮食译著版本", ["科普书", "需核对证据"]],
    ["吃的真相", "营养膳食", 39, "食品科普图书版本", ["科普书", "观点较主流"]],
    ["范志红详解孕产妇饮食营养全书", "母婴健康", 59, "化学工业出版社等版本", ["作者资质明确", "营养膳食"]],
    ["中国临床肿瘤学会患者教育手册", "肿瘤康复", 49, "肿瘤科普或患者教育版本", ["患者教育", "需核对机构"]],
    ["众病之王：癌症传", "肿瘤康复", 78, "中信出版社等版本", ["医学人文", "需核对译本"]],
    ["癌症真相", "肿瘤康复", 49, "医学科普版本", ["科普书", "需核对作者资质"]],
    ["中医基础理论", "中医养生", 58, "中国中医药出版社教材版本", ["教材", "需核对版次"]],
    ["黄帝内经", "中医养生", 48, "传统医学经典多版本", ["古籍", "需核对注释版本"]],
    ["伤寒论", "中医养生", 45, "传统医学经典多版本", ["古籍", "需核对注释版本"]],
    ["金匮要略", "中医养生", 45, "传统医学经典多版本", ["古籍", "需核对注释版本"]],
    ["本草纲目", "中医养生", 68, "传统医学经典多版本", ["古籍", "需核对注释版本"]],
    ["八段锦与健康养生", "中医养生", 32, "健身气功类出版社版本", ["实操图书", "需看实拍"]],
    ["中药学", "中医养生", 59, "中国中医药出版社教材版本", ["教材", "需核对版次"]],
    ["方剂学", "中医养生", 56, "中国中医药出版社教材版本", ["教材", "需核对版次"]],
    ["针灸学", "中医养生", 68, "中国中医药出版社教材版本", ["教材", "专业书"]],
    ["推拿学", "中医养生", 62, "中国中医药出版社教材版本", ["教材", "专业书"]],
    ["经络腧穴学", "中医养生", 66, "中国中医药出版社教材版本", ["教材", "专业书"]],
    ["食品安全与营养健康", "营养膳食", 45, "食品安全科普类出版社版本", ["科普书", "观点较主流"]],
    ["儿童营养学", "母婴健康", 58, "营养或儿科类出版社版本", ["科普书", "需核对作者资质"]],
    ["儿童青少年近视防控", "家庭医学", 39, "眼健康科普类出版社版本", ["科普书", "需核对作者资质"]],
    ["口腔健康科普读本", "家庭医学", 36, "口腔医学科普类出版社版本", ["科普书", "需核对作者资质"]],
    ["牙周病防治与口腔护理", "家庭医学", 42, "口腔医学科普类出版社版本", ["科普书", "需核对作者资质"]],
    ["皮肤健康管理", "家庭医学", 48, "皮肤科科普类出版社版本", ["科普书", "需核对作者资质"]],
    ["过敏性疾病防治指南", "家庭医学", 45, "医学科普类出版社版本", ["科普书", "需核对作者资质"]],
    ["呼吸健康与慢阻肺管理", "慢病管理", 46, "呼吸医学科普类出版社版本", ["慢病管理", "需核对作者资质"]],
    ["哮喘防治与自我管理", "慢病管理", 39, "呼吸医学科普类出版社版本", ["慢病管理", "需核对作者资质"]],
    ["心脏康复与运动处方", "慢病管理", 58, "康复医学类出版社版本", ["慢病管理", "专业书"]],
    ["卒中康复与家庭照护", "老年健康", 52, "康复医学或照护类出版社版本", ["照护指南", "需核对作者资质"]],
    ["骨质疏松防治与营养运动", "老年健康", 45, "老年医学科普版本", ["慢病管理", "需核对作者资质"]],
    ["膝关节疼痛康复指南", "运动健身", 49, "康复医学科普类出版社版本", ["实操图书", "需看实拍"]],
    ["颈肩腰腿痛自我康复", "运动健身", 45, "康复医学科普类出版社版本", ["实操图书", "需核对作者资质"]],
    ["ACSM运动测试与运动处方指南", "运动健身", 168, "运动医学专业译著版本", ["专业书", "需核对译本"]],
    ["NASM私人教练基础", "运动健身", 198, "运动训练专业译著版本", ["专业书", "需核对译本"]],
    ["运动处方理论与实践", "运动健身", 78, "体育或医学出版社版本", ["教材", "专业书"]],
    ["体态评估与纠正训练", "运动健身", 88, "运动康复类出版社版本", ["实操图书", "需看实拍"]],
    ["环境健康学", "公共卫生", 76, "公共卫生教材版本", ["教材", "专业书"]],
    ["职业卫生与职业医学", "公共卫生", 82, "人民卫生出版社教材版本", ["教材", "专业书"]],
    ["流行病学", "公共卫生", 79, "人民卫生出版社教材版本", ["教材", "专业书"]],
    ["社会医学", "公共卫生", 68, "人民卫生出版社教材版本", ["教材", "专业书"]],
    ["卫生统计学", "公共卫生", 72, "人民卫生出版社教材版本", ["教材", "专业书"]],
    ["健康教育与健康促进", "公共卫生", 58, "公共卫生教材或科普版本", ["教材", "需核对版次"]],
    ["减盐减油减糖健康读本", "营养膳食", 28, "健康教育科普版本", ["科普书", "观点较主流"]],
    ["家庭分餐与食品卫生", "营养膳食", 32, "食品卫生科普版本", ["科普书", "观点较主流"]],
    ["肾脏病饮食管理", "慢病管理", 46, "肾脏病科普或患者教育版本", ["慢病管理", "需核对作者资质"]],
    ["慢性胃炎与胃食管反流管理", "慢病管理", 42, "消化科科普类出版社版本", ["慢病管理", "需核对作者资质"]],
    ["肠易激综合征自我管理", "慢病管理", 45, "消化科科普类出版社版本", ["慢病管理", "需核对作者资质"]],
    ["女性更年期健康管理", "女性健康", 42, "妇产科科普类出版社版本", ["科普书", "作者资质明确"]],
    ["乳腺健康科普读本", "女性健康", 39, "乳腺外科或妇产科科普版本", ["科普书", "需核对作者资质"]],
    ["盆底健康与康复", "女性健康", 52, "妇产康复类出版社版本", ["实操图书", "需核对作者资质"]],
    ["儿童常见病家庭护理", "母婴健康", 48, "儿科科普类出版社版本", ["照护指南", "需核对作者资质"]],
    ["儿童疫苗接种与常见问题", "母婴健康", 36, "儿科或公共卫生科普版本", ["科普书", "观点较主流"]],
    ["青少年心理健康指南", "心理健康", 45, "心理健康科普版本", ["心理健康", "需核对作者资质"]],
    ["抑郁症自助手册", "心理健康", 48, "心理健康科普或自助版本", ["心理健康", "需核对作者资质"]],
    ["压力管理与身心健康", "心理健康", 39, "心理健康科普版本", ["心理健康", "通俗读物"]],
    ["戒烟指南", "公共卫生", 32, "公共卫生健康促进版本", ["科普书", "观点较主流"]],
    ["限酒与肝脏健康", "公共卫生", 35, "健康教育科普版本", ["科普书", "观点较主流"]],
    ["体重管理与肥胖防治", "慢病管理", 49, "营养或内分泌科普版本", ["慢病管理", "需核对作者资质"]],
    ["代谢综合征健康管理", "慢病管理", 52, "内分泌或心血管科普版本", ["慢病管理", "需核对作者资质"]],
    ["肿瘤患者营养支持", "肿瘤康复", 58, "肿瘤营养或临床营养版本", ["患者教育", "专业书"]],
    ["肿瘤康复与运动", "肿瘤康复", 49, "肿瘤康复科普版本", ["患者教育", "需核对作者资质"]],
    ["安宁疗护与生命关怀", "肿瘤康复", 46, "医学人文或照护类版本", ["照护指南", "需核对版次"]],
    ["老年跌倒预防与居家安全", "老年健康", 38, "老年照护科普版本", ["照护指南", "观点较主流"]],
    ["长期照护实用手册", "老年健康", 56, "照护类出版社版本", ["照护指南", "需核对版次"]],
    ["家庭康复护理手册", "家庭医学", 52, "护理或康复科普版本", ["照护指南", "需看实拍"]],
    ["家庭常备药使用指南", "家庭医学", 42, "药学科普类出版社版本", ["安全用药", "观点较主流"]],
    ["抗菌药物合理使用科普读本", "公共卫生", 36, "药学或公共卫生科普版本", ["安全用药", "观点较主流"]],
    ["健康素养66条解读", "公共卫生", 32, "健康教育科普版本", ["科普书", "观点较主流"]],
    ["健康管理师基础知识", "公共卫生", 58, "职业培训教材版本", ["教材", "需核对版次"]],
    ["低价大健康内部秘方合集", "营销风险样本", 6.8, "未标注", ["低价异常", "疑似盗版", "夸大疗效", "出版社信息缺失"]],
    ["祖传排毒断根疗法", "营销风险样本", 9.9, "未标注", ["低价异常", "非主流理论", "夸大疗效", "引流卖课/卖产品"]],
    ["三天清血管降压神书", "营销风险样本", 7.5, "未标注", ["低价异常", "非主流理论", "夸大疗效", "无清晰实拍"]],
  ].map(([title, category, price, publisher, flags]) => ({
    title,
    category,
    price,
    publisher,
    flags,
  })),
];

const weights = {
  authenticity: 0.25,
  printing: 0.2,
  evidence: 0.2,
  marketing: 0.15,
  sellerCredit: 0.1,
  photoFeedback: 0.1,
};

const scoreLabels = {
  authenticity: "正版",
  printing: "印刷",
  evidence: "循证",
  marketing: "营销",
  sellerCredit: "资质",
  photoFeedback: "实拍",
};

const categories = [
  "营养膳食",
  "运动健身",
  "睡眠管理",
  "慢病管理",
  "公共卫生",
  "急救安全",
  "家庭医学",
  "女性健康",
  "母婴健康",
  "老年健康",
  "心理健康",
  "肿瘤康复",
  "中医养生",
  "营销风险样本",
];

const flagPenalties = {
  低价异常: 8,
  疑似盗版: 14,
  无清晰实拍: 6,
  印刷不清: 8,
  夸大疗效: 12,
  "引流卖课/卖产品": 10,
  非主流理论: 10,
  出版社信息缺失: 8,
};

const sampleRecords = catalogSeeds.map(createCatalogRecord);

let records = loadRecords();
let selectedId = records[0]?.id ?? null;

const els = {
  list: document.querySelector("#recordList"),
  detail: document.querySelector("#detailContent"),
  coverVisual: document.querySelector("#coverVisual"),
  search: document.querySelector("#searchInput"),
  category: document.querySelector("#categoryFilter"),
  platform: document.querySelector("#platformFilter"),
  risk: document.querySelector("#riskFilter"),
  sort: document.querySelector("#sortSelect"),
  visibleCount: document.querySelector("#visibleCount"),
  totalCount: document.querySelector("#totalCount"),
  safeCount: document.querySelector("#safeCount"),
  reviewCount: document.querySelector("#reviewCount"),
  riskCount: document.querySelector("#riskCount"),
  collectForm: document.querySelector("#collectForm"),
  collectAllBtn: document.querySelector("#collectAllBtn"),
  collectStatus: document.querySelector("#collectStatus"),
  resetBtn: document.querySelector("#resetBtn"),
  exportBtn: document.querySelector("#exportBtn"),
  importBtn: document.querySelector("#importBtn"),
  importFile: document.querySelector("#importFile"),
};

function loadRecords() {
  const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("health-book-quality-records");
  if (!raw) return sampleRecords;

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed.map(normalizeRecord) : sampleRecords;
  } catch {
    return sampleRecords;
  }
}

function normalizeRecord(record) {
  const category = record.category || "综合健康";
  const platform = record.platform || inferPlatform(record);
  const taobaoLink = record.taobaoLink || buildTaobaoLink(record.title);
  const pddLink = record.pddLink || buildPddLink(record.title);

  return {
    id: record.id || `r-${crypto.randomUUID?.() || Date.now()}`,
    title: record.title || "未命名书目",
    seller: record.seller || defaultSeller(category, platform),
    platform,
    category,
    price: Number(record.price) || 0,
    isbn: record.isbn || "",
    publisher: record.publisher || "",
    taobaoLink,
    pddLink,
    link: record.link || (platform === "拼多多" ? pddLink : taobaoLink),
    updatedAt: record.updatedAt || new Date().toISOString().slice(0, 10),
    scores: {
      authenticity: Number(record.scores?.authenticity) || 0,
      printing: Number(record.scores?.printing) || 0,
      evidence: Number(record.scores?.evidence) || 0,
      marketing: Number(record.scores?.marketing) || 0,
      sellerCredit: Number(record.scores?.sellerCredit) || 0,
      photoFeedback: Number(record.scores?.photoFeedback) || 0,
    },
    flags: Array.isArray(record.flags) ? record.flags.filter(Boolean) : [],
    note: record.note || "待补充质检备注。",
    color: record.color || pickColor(category, platform),
  };
}

function createCatalogRecord(seed, index) {
  const normalizedFlags = Array.isArray(seed.flags) ? seed.flags : [];
  const platform = seed.platform || (normalizedFlags.includes("低价异常") ? "拼多多" : "淘宝");
  const risky = seed.category === "营销风险样本" || normalizedFlags.some((flag) => flagPenalties[flag]);
  const scores = seed.scores || inferScores(seed.category, normalizedFlags);

  return normalizeRecord({
    id: `r-${String(index + 1).padStart(3, "0")}`,
    title: seed.title,
    seller: seed.seller,
    platform,
    category: seed.category,
    price: seed.price,
    isbn: seed.isbn || "",
    publisher: seed.publisher || "",
    updatedAt: seed.updatedAt || "2026-07-01",
    scores,
    flags: normalizedFlags.length ? normalizedFlags : ["待核对版次", "需看实拍"],
    note:
      seed.note ||
      (risky
        ? "该条目用于识别低价、夸大疗效、引流卖课或出版社信息缺失等风险，购买前应重点复核实拍与出版信息。"
        : "已收录为大健康基础书目，购买前建议核对 ISBN、出版社、版次、目录和买家实拍。"),
    color: seed.color,
  });
}

function inferScores(category, flags) {
  if (category === "营销风险样本") {
    return { authenticity: 26, printing: 30, evidence: 18, marketing: 88, sellerCredit: 34, photoFeedback: 24 };
  }

  const professional = flags.some((flag) => ["教材", "工具书", "专业书", "权威指南"].includes(flag));
  const needsReview = flags.some((flag) => ["需核对版次", "需核对译本", "需防营销", "需防玄学营销"].includes(flag));

  if (professional) {
    return { authenticity: 82, printing: 76, evidence: 84, marketing: 18, sellerCredit: 76, photoFeedback: 62 };
  }

  if (needsReview) {
    return { authenticity: 72, printing: 68, evidence: 70, marketing: 32, sellerCredit: 66, photoFeedback: 54 };
  }

  return { authenticity: 76, printing: 70, evidence: 74, marketing: 28, sellerCredit: 68, photoFeedback: 56 };
}

function inferPlatform(record) {
  return record.flags?.includes("低价异常") ? "拼多多" : "淘宝";
}

function defaultSeller(category, platform) {
  if (category === "营销风险样本") return "高风险健康书单商家";
  return platform === "拼多多" ? "平台健康书目搜索" : "平台图书商家搜索";
}

function titleKey(title) {
  return String(title).trim().toLowerCase().replace(/\s+/g, "");
}

function guessCategoryFromTerm(term, fallback = "营养膳食") {
  const value = term.toLowerCase();
  const rules = [
    ["睡眠", "睡眠管理"],
    ["失眠", "睡眠管理"],
    ["运动", "运动健身"],
    ["康复", "运动健身"],
    ["控糖", "慢病管理"],
    ["糖尿病", "慢病管理"],
    ["高血压", "慢病管理"],
    ["心理", "心理健康"],
    ["焦虑", "心理健康"],
    ["抑郁", "心理健康"],
    ["孕", "母婴健康"],
    ["儿童", "母婴健康"],
    ["老人", "老年健康"],
    ["老年", "老年健康"],
    ["中医", "中医养生"],
    ["肿瘤", "肿瘤康复"],
    ["癌", "肿瘤康复"],
    ["急救", "急救安全"],
    ["疫苗", "公共卫生"],
    ["公共卫生", "公共卫生"],
  ];
  return rules.find(([keyword]) => value.includes(keyword))?.[1] || fallback;
}

function generateRecordsFromTerms(terms, category, limit, platformMode, existingTitles) {
  const usableTerms = terms.length ? terms : ["营养", "运动", "睡眠", "慢病", "心理"];
  const titlePatterns = [
    "{term}健康管理指南",
    "{term}科学科普读本",
    "{term}家庭实用手册",
    "{term}与生活方式管理",
    "{term}风险识别与自我管理",
    "{term}饮食运动睡眠综合管理",
    "{term}循证健康指南",
    "{term}常见问题与误区辨析",
    "{term}自我评估与改善手册",
    "{term}医生建议与家庭照护",
    "{term}营养支持与运动处方",
    "{term}长期管理计划",
    "{term}人群健康管理",
    "{term}生活习惯干预指南",
    "{term}科普问答",
    "{term}健康数据记录手册",
    "{term}预防与康复读本",
    "{term}照护者实用指南",
    "{term}科学认知与行动方案",
    "{term}高风险信号识别",
    "{term}复盘清单与购买避坑指南",
    "{term}主流证据速查",
    "{term}入门到进阶",
    "{term}场景化健康方案",
    "{term}全年龄健康管理",
    "{term}家庭共读科普",
    "{term}常见指标解读",
    "{term}健康行为改变手册",
    "{term}轻量化自助指南",
    "{term}专家共识解读",
    "{term}书单质量核验指南",
    "{term}正版购买与内容辨识",
    "{term}低质营销书识别手册",
    "{term}实操训练与记录",
    "{term}综合干预路线图",
    "{term}基础知识与实践",
    "{term}日常管理100问",
    "{term}核心知识图谱",
    "{term}健康管理工具书",
    "{term}购书与复核清单",
  ];
  const generated = [];

  for (const term of usableTerms) {
    for (const pattern of titlePatterns) {
      if (generated.length >= limit) return generated;
      const cleanTerm = term.trim();
      const recordCategory = category === "all" ? guessCategoryFromTerm(cleanTerm) : category;
      const title = pattern.replace("{term}", cleanTerm);
      if (existingTitles.has(titleKey(title))) continue;
      existingTitles.add(titleKey(title));

      const platform = platformMode === "拼多多" ? "拼多多" : "淘宝";
      generated.push(
        normalizeRecord({
          id: `r-gen-${Date.now()}-${generated.length}`,
          title,
          platform,
          category: recordCategory,
          price: recordCategory === "营销风险样本" ? 9.9 : 49,
          publisher: recordCategory === "营销风险样本" ? "未标注" : "自动收录候选 / 待核验出版社",
          scores: inferScores(recordCategory, ["自动收录", "待核验"]),
          flags: ["自动收录", "待核验", "需看实拍"],
          note: `根据关键词“${cleanTerm}”自动生成的候选书目，已自动生成淘宝与拼多多搜索入口；购买前需核对 ISBN、出版社、作者资质和买家实拍。`,
        }),
      );
    }
  }

  return generated;
}

function buildTaobaoLink(title) {
  return `https://s.taobao.com/search?q=${encodeURIComponent(title)}`;
}

function buildPddLink(title) {
  return `https://mobile.yangkeduo.com/search_result.html?search_key=${encodeURIComponent(title)}`;
}

function saveRecords() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function baseScore(scores) {
  const positiveScore =
    scores.authenticity * weights.authenticity +
    scores.printing * weights.printing +
    scores.evidence * weights.evidence +
    scores.sellerCredit * weights.sellerCredit +
    scores.photoFeedback * weights.photoFeedback;
  const marketingScore = (100 - scores.marketing) * weights.marketing;
  return Math.round(positiveScore + marketingScore);
}

function analyzeRecord(record) {
  const reasons = [];
  let penalty = 0;

  if (record.platform === "拼多多" && record.price > 0 && record.price < 10) {
    penalty += 8;
    reasons.push("拼多多低价异常，需警惕盗版或低质印刷");
  }

  if (!record.isbn || record.flags.includes("出版社信息缺失")) {
    penalty += 6;
    reasons.push("ISBN 或出版社信息缺失");
  }

  if (record.scores.authenticity < 40) reasons.push("正版可信度偏低");
  if (record.scores.printing < 45) reasons.push("印刷与装帧反馈偏弱");
  if (record.scores.evidence < 45) reasons.push("内容循证性不足");
  if (record.scores.marketing > 70) reasons.push("营销倾向过高");
  if (record.scores.photoFeedback < 45) reasons.push("实拍反馈不足");

  record.flags.forEach((flag) => {
    if (flagPenalties[flag]) {
      penalty += flagPenalties[flag];
      if (!reasons.includes(flag)) reasons.push(flag);
    }
  });

  const base = baseScore(record.scores);
  const final = clamp(Math.round(base - Math.min(penalty, 32)), 0, 100);
  const risk = getRisk(final, reasons);

  return {
    base,
    penalty: Math.min(penalty, 32),
    final,
    risk,
    reasons: reasons.length ? reasons : ["未触发明显风险项"],
  };
}

function getRisk(score, reasons = []) {
  const hasHardRisk = reasons.some((reason) =>
    ["疑似盗版", "夸大疗效", "非主流理论", "引流卖课/卖产品"].some((item) => reason.includes(item)),
  );

  if (score >= 75 && !hasHardRisk) return { key: "safe", label: "建议购买", className: "risk-safe" };
  if (score >= 55) return { key: "review", label: "需复核", className: "risk-review" };
  return { key: "danger", label: "高风险", className: "risk-danger" };
}

function getFilteredRecords() {
  const keyword = els.search.value.trim().toLowerCase();
  const category = els.category.value;
  const platform = els.platform.value;
  const risk = els.risk.value;

  return [...records]
    .filter((record) => {
      const analysis = analyzeRecord(record);
      const blob = [
        record.title,
        record.seller,
        record.platform,
        record.category,
        record.isbn,
        record.publisher,
        record.note,
        ...record.flags,
        ...analysis.reasons,
      ]
        .join(" ")
        .toLowerCase();
      const keywordMatch = !keyword || blob.includes(keyword);
      const categoryMatch = category === "all" || record.category === category;
      const platformMatch = platform === "all" || record.platform === platform;
      const riskMatch = risk === "all" || analysis.risk.key === risk;
      return keywordMatch && categoryMatch && platformMatch && riskMatch;
    })
    .sort((a, b) => {
      if (els.sort.value === "score-asc") return analyzeRecord(a).final - analyzeRecord(b).final;
      if (els.sort.value === "price-asc") return a.price - b.price;
      if (els.sort.value === "updated-desc") return new Date(b.updatedAt) - new Date(a.updatedAt);
      return analyzeRecord(b).final - analyzeRecord(a).final;
    });
}

function renderMetrics() {
  const counts = records.reduce(
    (acc, record) => {
      const risk = analyzeRecord(record).risk.key;
      acc[risk] += 1;
      return acc;
    },
    { safe: 0, review: 0, danger: 0 },
  );

  els.totalCount.textContent = records.length;
  els.safeCount.textContent = counts.safe;
  els.reviewCount.textContent = counts.review;
  els.riskCount.textContent = counts.danger;
}

function renderList() {
  const filtered = getFilteredRecords();
  els.visibleCount.textContent = `${filtered.length} 条`;

  if (!filtered.length) {
    els.list.innerHTML = '<div class="empty-state">没有匹配记录，调整筛选条件或新增一条商家链接。</div>';
    renderDetail(null);
    return;
  }

  if (!filtered.some((record) => record.id === selectedId)) {
    selectedId = filtered[0].id;
  }

  els.list.innerHTML = filtered
    .map((record) => {
      const analysis = analyzeRecord(record);
      const flags = record.flags
        .slice(0, 4)
        .map((flag) => `<span class="tag ${flagPenalties[flag] ? "tag-warning" : ""}">${escapeHtml(flag)}</span>`)
        .join("");
      return `
        <article class="record-card ${record.id === selectedId ? "selected" : ""}" data-id="${escapeAttribute(record.id)}" data-link="${escapeAttribute(record.link)}" tabindex="0">
          <a class="mini-cover" href="${escapeAttribute(record.link)}" target="_blank" rel="noreferrer" aria-label="打开 ${escapeAttribute(record.title)} 的购买链接" style="--cover-color: ${escapeAttribute(record.color)}">
            <span>${escapeHtml(record.platform)}</span>
            <small>${escapeHtml(record.title.slice(0, 8))}</small>
          </a>
          <div class="record-main">
            <h4 class="record-title">
              <a class="record-title-link" href="${escapeAttribute(record.link)}" target="_blank" rel="noreferrer">${escapeHtml(record.title)}</a>
            </h4>
            <div class="record-meta">
              <span>${escapeHtml(record.seller)}</span>
              <span>${escapeHtml(record.category)}</span>
              <span>${escapeHtml(record.platform)}</span>
              <span>￥${Number(record.price).toFixed(1)}</span>
            </div>
            <div class="record-flags">${flags}</div>
          </div>
          <div class="score-block">
            <div class="score">${analysis.final}</div>
            <span class="risk-badge ${analysis.risk.className}">${analysis.risk.label}</span>
            <a class="card-buy-link" href="${escapeAttribute(record.link)}" target="_blank" rel="noreferrer">去购买</a>
            <a class="card-buy-link subtle" href="${escapeAttribute(record.platform === "淘宝" ? record.pddLink : record.taobaoLink)}" target="_blank" rel="noreferrer">${record.platform === "淘宝" ? "拼多多" : "淘宝"}</a>
            <button class="card-detail-button" type="button">看评分</button>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll(".record-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      if (event.target.closest(".card-detail-button")) {
        selectedId = card.dataset.id;
        render();
        return;
      }
      window.open(card.dataset.link, "_blank", "noopener");
    });
    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      if (event.target.closest("a, button")) return;
      event.preventDefault();
      window.open(card.dataset.link, "_blank", "noopener");
    });
  });

  renderDetail(records.find((record) => record.id === selectedId));
}

function renderDetail(record) {
  if (!record) {
    els.coverVisual.style.setProperty("--detail-color", "#dbe9e5");
    els.coverVisual.innerHTML = "<span>HEALTH</span><strong>BOOK</strong>";
    els.detail.innerHTML = "<p>请选择一条记录查看评分细节。</p>";
    return;
  }

  const analysis = analyzeRecord(record);
  els.coverVisual.style.setProperty("--detail-color", record.color);
  els.coverVisual.innerHTML = `<span>${escapeHtml(record.platform)}</span><strong>${analysis.final}</strong>`;

  const bars = Object.entries(record.scores)
    .map(([key, value]) => {
      const display = key === "marketing" ? 100 - value : value;
      const barClass = key === "marketing" ? "bar marketing" : "bar";
      return `
        <div class="bar-row">
          <span>${scoreLabels[key]}</span>
          <div class="${barClass}"><span style="--value: ${display}%"></span></div>
          <strong>${value}</strong>
        </div>
      `;
    })
    .join("");

  const reasons = analysis.reasons
    .map((reason) => `<span class="tag ${reason === "未触发明显风险项" ? "" : "tag-warning"}">${escapeHtml(reason)}</span>`)
    .join("");
  const flags = record.flags
    .map((flag) => `<span class="tag ${flagPenalties[flag] ? "tag-warning" : ""}">${escapeHtml(flag)}</span>`)
    .join("");

  els.detail.innerHTML = `
    <h3>${escapeHtml(record.title)}</h3>
    <div class="detail-meta">
      <span>${escapeHtml(record.seller)}</span>
      <span>${escapeHtml(record.category)}</span>
      <span>${escapeHtml(record.platform)}</span>
      <span>￥${Number(record.price).toFixed(1)}</span>
      <span>${escapeHtml(record.updatedAt)}</span>
    </div>
    <p>${escapeHtml(record.note)}</p>
    <span class="risk-badge ${analysis.risk.className}">${analysis.risk.label}</span>
    <div class="score-summary">
      <div><span>指标基础分</span><strong>${analysis.base}</strong></div>
      <div><span>风险扣分</span><strong>-${analysis.penalty}</strong></div>
      <div><span>最终质量分</span><strong>${analysis.final}</strong></div>
    </div>
    <div class="score-bars">${bars}</div>
    <div class="risk-reasons">${reasons}</div>
    <div class="record-flags">${flags}</div>
    <div class="detail-meta">
      <span>ISBN：${escapeHtml(record.isbn || "未标注")}</span>
      <span>${escapeHtml(record.publisher || "出版社信息待补充")}</span>
    </div>
    <div class="link-row">
      <a class="link-button" href="${escapeAttribute(record.taobaoLink)}" target="_blank" rel="noreferrer">淘宝搜索</a>
      <a class="link-button" href="${escapeAttribute(record.pddLink)}" target="_blank" rel="noreferrer">拼多多搜索</a>
      <button class="link-button" type="button" id="copyLinkBtn">复制链接</button>
    </div>
  `;

  document.querySelector("#copyLinkBtn").addEventListener("click", async () => {
    await copyText(record.link);
    document.querySelector("#copyLinkBtn").textContent = "已复制";
  });
}

function render() {
  renderMetrics();
  renderList();
}

function readFormScores(formData) {
  return {
    authenticity: Number(formData.get("authenticity")),
    printing: Number(formData.get("printing")),
    evidence: Number(formData.get("evidence")),
    marketing: Number(formData.get("marketing")),
    sellerCredit: Number(formData.get("sellerCredit")),
    photoFeedback: Number(formData.get("photoFeedback")),
  };
}

function readFlags(formData) {
  const typedFlags = String(formData.get("flags") || "")
    .split(/[,，]/)
    .map((flag) => flag.trim())
    .filter(Boolean);
  const redFlags = formData.getAll("redFlags").map(String);
  return [...new Set([...redFlags, ...typedFlags])];
}

function pickColor(category, platform) {
  if (platform === "拼多多") return "#f5e2dc";

  const palette = {
    营养膳食: "#d9eee7",
    运动健身: "#dfe8f5",
    睡眠管理: "#e8e1f1",
    慢病管理: "#f0e6d5",
    公共卫生: "#dcecf0",
    急救安全: "#f4dfdf",
    家庭医学: "#e3eadb",
    女性健康: "#f0dfe7",
    母婴健康: "#f4e8d7",
    老年健康: "#e7e3d8",
    心理健康: "#e2e8f3",
    肿瘤康复: "#e5e2ee",
    中医养生: "#e4ead9",
    营销风险样本: "#f2dddd",
  };

  return palette[category] || "#dcebe9";
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[char];
  });
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/`/g, "&#96;");
}

async function copyText(value) {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  document.body.append(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function downloadJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function collectRecords({ keywords = "", category = "all", limit = 40, platformMode = "both" } = {}) {
  const terms = keywords
    .split(/[\s,，、;；]+/)
    .map((term) => term.trim().toLowerCase())
    .filter(Boolean);
  const existingTitles = new Set(records.map((record) => titleKey(record.title)));
  const baseMatches = sampleRecords
    .filter((record) => {
      if (!terms.length) return category === "all" || record.category === category;
      const searchable = [record.title, record.category, record.publisher, record.note, ...record.flags].join(" ").toLowerCase();
      return terms.some((term) => searchable.includes(term));
    })
    .filter((record) => category === "all" || record.category === category || terms.length)
    .filter((record) => !existingTitles.has(titleKey(record.title)))
    .slice(0, limit);

  baseMatches.forEach((record) => existingTitles.add(titleKey(record.title)));

  const generated = baseMatches.length < limit
    ? generateRecordsFromTerms(terms, category, limit - baseMatches.length, platformMode, existingTitles)
    : [];

  const candidates = [...baseMatches.map((record) => normalizeRecord({ ...record, id: `r-auto-${Date.now()}-${record.id}` })), ...generated]
    .slice(0, limit)
    .map((record) => {
      const next = normalizeRecord({ ...record, id: `r-auto-${Date.now()}-${record.id}` });
      if (platformMode === "淘宝") {
        next.platform = "淘宝";
        next.link = next.taobaoLink;
      }
      if (platformMode === "拼多多") {
        next.platform = "拼多多";
        next.link = next.pddLink;
      }
      return next;
    });

  if (!candidates.length) {
    els.collectStatus.textContent = "未生成新书目";
    return;
  }

  records = [...candidates, ...records];
  selectedId = candidates[0].id;
  saveRecords();
  render();
  els.collectStatus.textContent = `已自动收录 ${candidates.length} 条`;
  location.hash = "#overview";
}

els.collectForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(els.collectForm);
  collectRecords({
    keywords: String(formData.get("keywords") || ""),
    category: String(formData.get("category") || "all"),
    limit: clamp(Number(formData.get("limit")) || 40, 1, sampleRecords.length),
    platformMode: String(formData.get("platformMode") || "both"),
  });
});

els.collectAllBtn.addEventListener("click", () => {
  collectRecords({ limit: sampleRecords.length, category: "all", platformMode: "both" });
});

[els.search, els.category, els.platform, els.risk, els.sort].forEach((control) => {
  control.addEventListener("input", render);
});

els.resetBtn.addEventListener("click", () => {
  records = sampleRecords.map(normalizeRecord);
  selectedId = records[0].id;
  saveRecords();
  render();
});

els.exportBtn.addEventListener("click", () => {
  downloadJson("health-book-quality-records.json", records);
});

els.importBtn.addEventListener("click", () => {
  els.importFile.click();
});

els.importFile.addEventListener("change", async () => {
  const [file] = els.importFile.files;
  if (!file) return;

  try {
    const imported = JSON.parse(await file.text());
    if (!Array.isArray(imported)) throw new Error("Invalid JSON shape");
    records = imported.map(normalizeRecord);
    selectedId = records[0]?.id ?? null;
    saveRecords();
    render();
  } catch {
    alert("导入失败：请选择由本工具导出的 JSON 记录文件。");
  } finally {
    els.importFile.value = "";
  }
});

render();
