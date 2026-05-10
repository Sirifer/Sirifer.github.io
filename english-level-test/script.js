const questions = [
  {
    id: 1,
    type: "词汇",
    category: "vocabulary",
    points: 1,
    prompt: 'The word "huge" is closest in meaning to:',
    options: ["tiny", "large", "late", "quiet"],
    answer: 1,
  },
  {
    id: 2,
    type: "语法",
    category: "grammar",
    points: 1,
    prompt: "She ___ to school every day.",
    options: ["go", "goes", "going", "gone"],
    answer: 1,
  },
  {
    id: 3,
    type: "语感",
    category: "usage",
    points: 1,
    prompt: 'Which sentence is the most natural?',
    options: [
      "I very like English.",
      "I like English very much.",
      "I am like English a lot.",
      "I liking English much.",
    ],
    answer: 1,
  },
  {
    id: 4,
    type: "阅读",
    category: "reading",
    points: 2,
    prompt:
      "Tom missed the bus, so he arrived late for class. Why was Tom late?",
    options: [
      "He woke up too early.",
      "He took the wrong book.",
      "He did not catch the bus.",
      "His class was canceled.",
    ],
    answer: 2,
  },
  {
    id: 5,
    type: "语法",
    category: "grammar",
    points: 2,
    prompt: "If I ___ more time, I would learn Spanish too.",
    options: ["have", "had", "will have", "am having"],
    answer: 1,
  },
  {
    id: 6,
    type: "词汇",
    category: "vocabulary",
    points: 2,
    prompt: 'Which word best completes the sentence? "Her explanation was clear and ___."',
    options: ["confusing", "helpful", "careless", "ordinaryly"],
    answer: 1,
  },
  {
    id: 7,
    type: "阅读",
    category: "reading",
    points: 2,
    prompt:
      "Many students study with music because it helps them relax. However, others prefer silence so they can concentrate better. What is the main idea?",
    options: [
      "All students dislike music.",
      "Students should only study in silence.",
      "Different students learn well in different environments.",
      "Music always improves memory.",
    ],
    answer: 2,
  },
  {
    id: 8,
    type: "语感",
    category: "usage",
    points: 2,
    prompt: 'Which reply fits best? "Would you mind opening the window?"',
    options: [
      "Yes, I do mind.",
      "Not at all.",
      "I opened it yesterday.",
      "The window is blue.",
    ],
    answer: 1,
  },
  {
    id: 9,
    type: "词汇",
    category: "vocabulary",
    points: 3,
    prompt: 'The phrase "come up with an idea" means:',
    options: [
      "to forget an idea",
      "to create or think of an idea",
      "to copy someone else's idea",
      "to explain an idea badly",
    ],
    answer: 1,
  },
  {
    id: 10,
    type: "语法",
    category: "grammar",
    points: 3,
    prompt: "By the time we arrived, the movie ___.",
    options: ["starts", "has started", "had started", "was starting"],
    answer: 2,
  },
  {
    id: 11,
    type: "阅读",
    category: "reading",
    points: 3,
    prompt:
      "Online learning offers flexibility, but it also requires strong self-discipline. Students who manage their schedule well often benefit the most. What can we infer?",
    options: [
      "Online learning is easier for everyone.",
      "Self-management is important in online learning.",
      "Traditional classrooms are unnecessary.",
      "Only excellent students can study online.",
    ],
    answer: 1,
  },
  {
    id: 12,
    type: "语感",
    category: "usage",
    points: 3,
    prompt: 'Choose the best sentence for a formal email:',
    options: [
      "Send me the file ASAP.",
      "I want the file now.",
      "Could you please send me the file when convenient?",
      "You should send the file to me.",
    ],
    answer: 2,
  },
  {
    id: 13,
    type: "词汇",
    category: "vocabulary",
    points: 2,
    prompt: 'If a plan is "feasible", it is:',
    options: ["expensive", "possible to do", "highly risky", "poorly designed"],
    answer: 1,
  },
  {
    id: 14,
    type: "语法",
    category: "grammar",
    points: 1,
    prompt: "Neither the teacher nor the students ___ ready for the trip.",
    options: ["was", "is", "are", "be"],
    answer: 2,
  },
  {
    id: 15,
    type: "阅读",
    category: "reading",
    points: 2,
    prompt:
      'A reviewer wrote, "The book is demanding, but rewarding." This most likely means the book:',
    options: [
      "is boring and too long",
      "is difficult but worth reading",
      "should only be read by children",
      "contains many rewards inside",
    ],
    answer: 1,
  },
];

const categoryMeta = {
  vocabulary: {
    name: "词汇",
    description: "识别单词和短语的真实含义。",
  },
  grammar: {
    name: "语法",
    description: "判断时态、句型和结构是否准确。",
  },
  reading: {
    name: "阅读",
    description: "提取信息、抓主旨和做简单推断。",
  },
  usage: {
    name: "语感",
    description: "看表达是否自然、得体、符合场景。",
  },
};

const levels = [
  {
    min: 0,
    max: 8,
    label: "四级基础待巩固",
    description: "你目前更适合先补基础，先把四级核心词汇、基础语法和短篇阅读稳定下来，再进入刷套卷阶段。",
    advice: [
      "先把四级高频词和真题核心短语打牢，不要一上来狂刷整套题。",
      "优先补时态、从句、主谓一致和常见固定搭配，减少基础失分。",
      "阅读先做短篇精读，把看懂句子放在做题速度前面。",
    ],
  },
  {
    min: 9,
    max: 15,
    label: "四级冲刺区",
    description: "你已经具备四级备考基础，但稳定性还不够，稍难一点的阅读和语法题容易波动。",
    advice: [
      "开始系统做四级真题，重点分析错因，不只是对答案。",
      "把听力高频场景词、阅读主旨题和翻译常考表达一起抓。",
      "写作先背熟通用开头、衔接句和结尾模板，提高输出稳定度。",
    ],
  },
  {
    min: 16,
    max: 22,
    label: "四级稳过 / 六级起步",
    description: "你的英语基础已经比较稳，四级大概率问题不大，接下来可以逐步把训练重心转到六级词汇和更复杂的阅读上。",
    advice: [
      "四级继续稳准确率，六级开始补高频词和长难句分析。",
      "阅读从定位答案升级到分析逻辑、态度和推断关系。",
      "写作和翻译要开始积累更正式、更高级的表达方式。",
    ],
  },
  {
    min: 23,
    max: 27,
    label: "六级冲刺区",
    description: "你已经具备不错的六级潜力，难点更多在长难句、正式表达和做题稳定性上。",
    advice: [
      "重点突破六级阅读推断题、复杂句和抽象词汇，不要只刷简单题。",
      "听力练抓主线信息和态度变化，避免只听见单词却没抓住意思。",
      "写作要从模板升级到有层次、有逻辑的段落表达。",
    ],
  },
  {
    min: 28,
    max: 30,
    label: "六级优势区",
    description: "你的英语基础已经很强，四六级对你来说更像稳定发挥问题，接下来更适合做精细化提分和表达升级。",
    advice: [
      "继续做六级真题时，重点放在时间分配、失误率和高分表达积累上。",
      "可以加入外刊精读、复述和英文写作改写，拉开和普通备考的差距。",
      "如果还要考研、雅思或托福，这个阶段很适合提前衔接更高阶训练。",
    ],
  },
];

const totalPoints = questions.reduce((sum, question) => sum + question.points, 0);
const categoryTotals = questions.reduce((totals, question) => {
  totals[question.category] = (totals[question.category] || 0) + question.points;
  return totals;
}, {});

const state = {
  currentIndex: 0,
  answers: Array(questions.length).fill(null),
};

const introCard = document.getElementById("intro-card");
const quizCard = document.getElementById("quiz-card");
const resultCard = document.getElementById("result-card");
const startBtn = document.getElementById("start-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const sectionTitle = document.getElementById("section-title");
const progressText = document.getElementById("progress-text");
const questionPoints = document.getElementById("question-points");
const progressBar = document.getElementById("progress-bar");
const questionType = document.getElementById("question-type");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");

const scoreText = document.getElementById("score-text");
const levelBadge = document.getElementById("level-badge");
const levelDescription = document.getElementById("level-description");
const strengthText = document.getElementById("strength-text");
const weaknessText = document.getElementById("weakness-text");
const categoryBreakdown = document.getElementById("category-breakdown");
const adviceList = document.getElementById("advice-list");
const shareCopy = document.getElementById("share-copy");
const copyShareBtn = document.getElementById("copy-share-btn");

function showCard(target) {
  [introCard, quizCard, resultCard].forEach((card) => {
    card.classList.toggle("active", card === target);
  });
}

function renderQuestion() {
  const question = questions[state.currentIndex];
  sectionTitle.textContent = "英语水平测试";
  progressText.textContent = `第 ${state.currentIndex + 1} / ${questions.length} 题`;
  questionPoints.textContent = `${question.points} 分`;
  progressBar.style.width = `${((state.currentIndex + 1) / questions.length) * 100}%`;
  questionType.textContent = `${question.type}判断`;
  questionText.textContent = question.prompt;

  optionsList.innerHTML = "";

  question.options.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-item";
    button.textContent = `${String.fromCharCode(65 + optionIndex)}. ${option}`;

    if (state.answers[state.currentIndex] === optionIndex) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      state.answers[state.currentIndex] = optionIndex;
      renderQuestion();
    });

    optionsList.appendChild(button);
  });

  prevBtn.disabled = state.currentIndex === 0;
  nextBtn.textContent =
    state.currentIndex === questions.length - 1 ? "提交结果" : "下一题";
}

function getLevel(score) {
  return levels.find((level) => score >= level.min && score <= level.max) || levels[0];
}

function buildCategoryStats() {
  const stats = {};

  questions.forEach((question, index) => {
    if (!stats[question.category]) {
      stats[question.category] = { score: 0, total: categoryTotals[question.category] };
    }

    if (state.answers[index] === question.answer) {
      stats[question.category].score += question.points;
    }
  });

  return stats;
}

function renderResults() {
  let score = 0;

  questions.forEach((question, index) => {
    if (state.answers[index] === question.answer) {
      score += question.points;
    }
  });

  const level = getLevel(score);
  const categoryStats = buildCategoryStats();
  const rankedCategories = Object.entries(categoryStats)
    .map(([key, value]) => ({
      key,
      ...value,
      ratio: value.total === 0 ? 0 : value.score / value.total,
    }))
    .sort((a, b) => b.ratio - a.ratio);

  const strongest = rankedCategories[0];
  const weakest = rankedCategories[rankedCategories.length - 1];

  scoreText.textContent = `${score} / ${totalPoints}`;
  levelBadge.textContent = level.label;
  levelDescription.textContent = level.description;
  strengthText.textContent = `${categoryMeta[strongest.key].name}表现最好，说明你在这部分更稳定。`;
  weaknessText.textContent = `${categoryMeta[weakest.key].name}还可以继续加强，拉升空间最大。`;

  categoryBreakdown.innerHTML = "";
  rankedCategories.forEach((item) => {
    const wrapper = document.createElement("article");
    wrapper.className = "breakdown-item";

    const row = document.createElement("div");
    row.className = "breakdown-row";

    const name = document.createElement("span");
    name.className = "breakdown-name";
    name.textContent = categoryMeta[item.key].name;

    const scoreNode = document.createElement("span");
    scoreNode.className = "breakdown-score";
    scoreNode.textContent = `${item.score} / ${item.total}`;

    row.append(name, scoreNode);

    const copy = document.createElement("p");
    copy.className = "breakdown-copy";
    copy.textContent = categoryMeta[item.key].description;

    wrapper.append(row, copy);
    categoryBreakdown.appendChild(wrapper);
  });

  adviceList.innerHTML = "";
  level.advice.forEach((tip) => {
    const li = document.createElement("li");
    li.textContent = tip;
    adviceList.appendChild(li);
  });

  shareCopy.textContent = `我刚测了一个四六级英语水平自测，结果是：${level.label}
综合得分：${score}/${totalPoints}
我最强的是：${categoryMeta[strongest.key].name}
我最该补的是：${categoryMeta[weakest.key].name}

准备四级/六级的真的可以先测一下，再决定接下来主攻词汇、语法还是阅读。
#英语 #四六级 #四级 #六级 #英语学习 #大学生`;

  showCard(resultCard);
}

function resetQuiz() {
  state.currentIndex = 0;
  state.answers = Array(questions.length).fill(null);
  showCard(introCard);
}

startBtn.addEventListener("click", () => {
  state.currentIndex = 0;
  showCard(quizCard);
  renderQuestion();
});

prevBtn.addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  if (state.answers[state.currentIndex] === null) {
    window.alert("先选一个答案，再继续哦。");
    return;
  }

  if (state.currentIndex === questions.length - 1) {
    renderResults();
    return;
  }

  state.currentIndex += 1;
  renderQuestion();
});

restartBtn.addEventListener("click", resetQuiz);

copyShareBtn.addEventListener("click", async () => {
  const content = shareCopy.textContent;

  if (!content) {
    return;
  }

  try {
    await navigator.clipboard.writeText(content);
    copyShareBtn.textContent = "已复制";
    window.setTimeout(() => {
      copyShareBtn.textContent = "复制文案";
    }, 1500);
  } catch (error) {
    window.alert("复制失败了，你可以手动复制下面这段文案。");
  }
});
