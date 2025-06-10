// Enhanced Web-compatible version of renderer.js
// Advanced MVP AI Bot with modern UI/UX and Complete AI System

// State Management
const AppState = {
  currentFile: null,
  openTabs: [],
  editor: null,
  chatVisible: true,
  sidebarVisible: true,
  visualizerVisible: true,
  isLoading: false,
  lastSaveTime: null,
  aiMetrics: {
    totalInteractions: 0,
    avgResponseTime: 0,
    userSatisfaction: 0.85,
    systemHealth: "excellent",
  },
};

// Real AI System Integration with Backend API
if (typeof window.electronAPI === "undefined") {
  window.electronAPI = {
    sendMessage: async (data) => {
      const startTime = Date.now();

      try {
        // Show real-time processing stages
        logToVisualizer("🔗 الاتصال بالخادم المركزي...");

        logToVisualizer("📤 إرسال الرسالة للمعالجة...");

        // Send request to real AI backend
        const response = await fetch("/api/message", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Requested-With": "XMLHttpRequest",
          },
          body: JSON.stringify({
            text: data.text,
            userId: getUserId(),
            personality: data.character || "alpha",
            options: {
              language: "arabic",
              advanced: true,
              debug: AppState.debug || false,
              includeMetadata: true,
              maxTokens: 500,
              sessionId: getSessionId(),
            },
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const result = await response.json();

        const processingTime = Date.now() - startTime;
        logToVisualizer(`✅ تم استقبال الرد في ${processingTime}ms`);

        // Display detailed processing information
        if (result.metadata) {
          logToVisualizer(
            `🧠 مصدر الرد: ${result.metadata.source === "llm" ? "نظام LLM المتقدم" : "النظام الداخلي"}`,
          );
          logToVisualizer(
            `🎯 مستوى الثقة: ${(result.metadata.confidence * 100).toFixed(1)}%`,
          );
          logToVisualizer(
            `❤️ المشاعر المكتشفة: ${result.metadata.emotion || "غير محدد"}`,
          );
          logToVisualizer(`🎭 الشخصية: ${result.metadata.personality}`);
          logToVisualizer(
            `⏱️ وقت المعالجة الخلفية: ${result.metadata.processingTime || 0}ms`,
          );
        }

        // Update metrics
        AppState.aiMetrics.totalInteractions++;
        AppState.aiMetrics.avgResponseTime =
          (AppState.aiMetrics.avgResponseTime + processingTime) / 2;

        return {
          text: result.response,
          metadata: {
            ...result.metadata,
            frontendProcessingTime: processingTime,
            timestamp: Date.now(),
            apiVersion: "1.0",
          },
        };
      } catch (error) {
        const processingTime = Date.now() - startTime;
        logToVisualizer(`❌ خطأ في الاتصال بالخادم: ${error.message}`);

        // Try to provide helpful error information
        if (error.message.includes("Failed to fetch")) {
          logToVisualizer("🔧 تأكد من تشغيل الخادم على المنفذ 3001");
          logToVisualizer("💡 تشغيل الخادم: cd src/backend && node server.js");
        }

        return generateFallbackResponse(data.character || "alpha", error);
      }
    },
    onDisplayCode: (callback) => {
      console.log(
        "Code display functionality configured for real backend integration",
      );
    },
  };

  // === Real System Helper Functions ===

  function getUserId() {
    // Generate or retrieve persistent user ID
    let userId = localStorage.getItem("mvp_ai_bot_user_id");
    if (!userId) {
      userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem("mvp_ai_bot_user_id", userId);
    }
    return userId;
  }

  function getSessionId() {
    // Generate or retrieve session ID for current browser session
    let sessionId = sessionStorage.getItem("mvp_ai_bot_session_id");
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem("mvp_ai_bot_session_id", sessionId);
    }
    return sessionId;
  }

  async function checkBackendHealth() {
    try {
      const response = await fetch("/health");
      if (response.ok) {
        const health = await response.json();
        logToVisualizer(`🏥 حالة النظام: ${health.status}`);
        return health;
      }
    } catch (error) {
      logToVisualizer(`❌ لا يمكن الوصول للخادم: ${error.message}`);
      return null;
    }
  }

  async function getSystemMetrics() {
    try {
      const response = await fetch("/api/metrics");
      if (response.ok) {
        const metrics = await response.json();
        return metrics;
      }
    } catch (error) {
      console.warn("Could not get system metrics:", error);
      return null;
    }
  }

  async function simulateProcessingDelay(min, max) {
    // Keep for compatibility, but reduce delays for real system
    const delay = Math.random() * (max - min) * 0.1 + min * 0.1;
    return new Promise((resolve) => setTimeout(resolve, delay));
  }

  async function generateAdvancedResponse(data) {
    const { text, character = "alpha" } = data;

    // Stage 1-3: Analysis
    const analysis = await analyzeUserInput(text);
    const emotionAnalysis = await analyzeEmotions(text);
    const contextAnalysis = await analyzeContext(text, character);

    // Stage 4-6: Processing
    const memoryContext = await retrieveMemoryContext(text, analysis);
    const personalityContext = await adaptPersonality(
      character,
      emotionAnalysis,
    );

    // Stage 7: LLM Decision (simulated)
    const shouldUseLLM = await decideLLMUsage(
      analysis,
      emotionAnalysis,
      contextAnalysis,
    );

    // Stage 8: Response Generation
    let response;
    if (shouldUseLLM && Math.random() > 0.3) {
      response = await generateLLMResponse(
        text,
        analysis,
        emotionAnalysis,
        character,
      );
    } else {
      response = await generateInternalResponse(
        text,
        analysis,
        emotionAnalysis,
        contextAnalysis,
        character,
      );
    }

    // Stage 9: Knowledge Extraction
    await extractAndStoreKnowledge(text, response, analysis);

    // Stage 10: Learning
    await updateLearningSystem(text, response, emotionAnalysis);

    return response;
  }

  async function analyzeUserInput(text) {
    const analysis = {
      intent: detectIntent(text),
      topics: extractTopics(text),
      complexity: calculateComplexity(text),
      language: detectLanguage(text),
      formality: analyzeFormality(text),
      urgency: detectUrgency(text),
      keywords: extractKeywords(text),
      entities: extractEntities(text),
    };

    logToVisualizer(
      `📊 تحليل النص: نية=${analysis.intent}, موضوع=${analysis.topics[0] || "عام"}`,
    );
    return analysis;
  }

  function detectIntent(text) {
    const intentPatterns = {
      question: [
        "شلون",
        "كيف",
        "وين",
        "متى",
        "ليش",
        "شنو",
        "من",
        "أي",
        "هل",
        "ما",
      ],
      request: [
        "اريد",
        "ممكن",
        "اطلب",
        "ساعدني",
        "قولي",
        "اعمل",
        "سوي",
        "أريد",
      ],
      complaint: [
        "مشكلة",
        "مو شغال",
        "خطأ",
        "مو زين",
        "سيء",
        "لا يعمل",
        "معطل",
      ],
      praise: ["رائع", "ممتاز", "حلو", "زين", "شكراً", "مشكور", "أحبك"],
      greeting: ["مرحبا", "سلام", "هلا", "أهلين", "صباح الخير", "مساء الخير"],
      goodbye: ["وداع", "باي", "مع السلامة", "أراك لاحقاً"],
      explanation: ["اشرح", "فسر", "وضح", "علمني", "عرفني"],
      comparison: ["أفضل", "الفرق", "مقارنة", "أي��ما", "أحسن"],
    };

    for (const [intent, patterns] of Object.entries(intentPatterns)) {
      if (patterns.some((pattern) => text.toLowerCase().includes(pattern))) {
        return intent;
      }
    }

    return "statement";
  }

  function extractTopics(text) {
    const topicMap = {
      programming: [
        "برمجة",
        "كود",
        "javascript",
        "html",
        "css",
        "تطوير",
        "موقع",
        "تطبيق",
        "برنامج",
      ],
      design: ["تصميم", "واجهة", "ألوان", "ui", "ux", "جميل", "شكل", "مظهر"],
      learning: ["تعلم", "درس", "شرح", "فهم", "دراسة", "معرفة", "تعليم"],
      help: ["مساعدة", "ساعدني", "مشكلة", "حل", "دعم", "إرشاد"],
      personal: ["اسم", "عمر", "أحب", "أكره", "أريد", "شخصي", "حياة"],
      technology: ["تقنية", "ذكي", "روبوت", "ذكاء اصطناعي", "تكنولوجيا"],
      work: ["عمل", "وظيفة", "مشروع", "شركة", "مهنة"],
      entertainment: ["لعبة", "فيلم", "موسيقى", "ترفيه", "مرح"],
    };

    const detectedTopics = [];
    Object.keys(topicMap).forEach((topic) => {
      const keywords = topicMap[topic];
      if (keywords.some((keyword) => text.toLowerCase().includes(keyword))) {
        detectedTopics.push(topic);
      }
    });

    return detectedTopics.length > 0 ? detectedTopics : ["general"];
  }

  function calculateComplexity(text) {
    const words = text.split(/\s+/);
    const avgWordLength =
      words.reduce((sum, word) => sum + word.length, 0) / words.length;
    const sentenceCount = text.split(/[.!?]/).length;
    const technicalTerms = [
      "برمجة",
      "تطوير",
      "تصميم",
      "نظام",
      "خوارزمية",
    ].filter((term) => text.includes(term)).length;

    if (avgWordLength > 7 || sentenceCount > 4 || technicalTerms > 2)
      return "high";
    if (avgWordLength > 5 || sentenceCount > 2 || technicalTerms > 0)
      return "medium";
    return "low";
  }

  function detectLanguage(text) {
    const arabicChars = (text.match(/[\u0600-\u06FF]/g) || []).length;
    const englishChars = (text.match(/[a-zA-Z]/g) || []).length;
    const totalChars = text.replace(/\s/g, "").length;

    if (arabicChars / totalChars > 0.7) return "arabic";
    if (englishChars / totalChars > 0.7) return "english";
    return "mixed";
  }

  function analyzeFormality(text) {
    const formalWords = ["حضرتك", "سيادتك", "تفضل", "من فضلك", "لو سمحت"];
    const informalWords = ["شلونك", "أخوي", "حبيبي", "يلا", "هاي", "شلون"];

    const formalCount = formalWords.filter((word) =>
      text.includes(word),
    ).length;
    const informalCount = informalWords.filter((word) =>
      text.includes(word),
    ).length;

    if (formalCount > informalCount) return "formal";
    if (informalCount > formalCount) return "informal";
    return "neutral";
  }

  function detectUrgency(text) {
    const urgentWords = ["بسرعة", "عاجل", "فوراً", "الآن", "سريع", "مستعجل"];
    const nonUrgentWords = ["لاحقاً", "ممكن", "وقت فراغ", "مو مستعجل"];

    const urgentCount = urgentWords.filter((word) =>
      text.includes(word),
    ).length;
    const nonUrgentCount = nonUrgentWords.filter((word) =>
      text.includes(word),
    ).length;

    if (urgentCount > nonUrgentCount) return "high";
    if (nonUrgentCount > urgentCount) return "low";
    return "normal";
  }

  function extractKeywords(text) {
    const stopWords = [
      "في",
      "من",
      "إلى",
      "على",
      "عن",
      "مع",
      "هذا",
      "هذه",
      "ذلك",
      "التي",
      "الذي",
    ];
    const words = text
      .toLowerCase()
      .split(/\s+/)
      .filter((word) => word.length > 2)
      .filter((word) => !stopWords.includes(word))
      .filter((word) => !/^\d+$/.test(word));

    const wordFreq = {};
    words.forEach((word) => {
      wordFreq[word] = (wordFreq[word] || 0) + 1;
    });

    return Object.entries(wordFreq)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([word]) => word);
  }

  function extractEntities(text) {
    const entities = {
      names: [],
      places: [],
      technologies: [],
      numbers: [],
    };

    // Extract potential names (capitalized words)
    const capitalizedWords = text.match(/[A-Z][a-z]+/g) || [];
    entities.names = capitalizedWords.slice(0, 3);

    // Extract numbers
    const numbers = text.match(/\d+/g) || [];
    entities.numbers = numbers.slice(0, 3);

    // Extract technology terms
    const techTerms = [
      "JavaScript",
      "HTML",
      "CSS",
      "React",
      "Vue",
      "Angular",
      "Node.js",
    ];
    entities.technologies = techTerms.filter((term) => text.includes(term));

    return entities;
  }

  async function analyzeEmotions(text) {
    const emotionAnalysis = {
      primary: detectPrimaryEmotion(text),
      secondary: detectSecondaryEmotions(text),
      intensity: calculateEmotionalIntensity(text),
      valence: calculateValence(text),
      arousal: calculateArousal(text),
      confidence: 0.8 + Math.random() * 0.2,
    };

    logToVisualizer(
      `💭 تحليل المشاعر: ${emotionAnalysis.primary} (شدة: ${emotionAnalysis.intensity.toFixed(2)})`,
    );
    return emotionAnalysis;
  }

  function detectPrimaryEmotion(text) {
    const emotionWords = {
      joy: ["سعيد", "فرحان", "مبسوط", "رائع", "ممتاز", "حلو", "مسرور"],
      sadness: ["حزين", "زعلان", "متضايق", "مكتئب", "أسف", "حسرة"],
      anger: ["زعلان", "غضبان", "متنرفز", "معصب", "مقهور", "بلعة"],
      fear: ["خايف", "قلقان", "متوتر", "خوف", "رعب", "هلع"],
      surprise: ["متفاجئ", "مندهش", "غريب", "عجيب", "مذهل"],
      love: ["أحب", "عاشق", "معجب", "أعشق", "أهوى"],
      excitement: ["متحمس", "متشوق", "منتظر", "متلهف"],
      disappointment: ["محبط", "مخيب", "متفائل", "مكسور"],
      pride: ["فخور", "معتز", "مفتخر", "أنجزت"],
      neutral: ["عادي", "طبيعي", "ماشي الحال", "لا بأس"],
    };

    let maxScore = 0;
    let primaryEmotion = "neutral";

    for (const [emotion, words] of Object.entries(emotionWords)) {
      const score = words.filter((word) => text.includes(word)).length;
      if (score > maxScore) {
        maxScore = score;
        primaryEmotion = emotion;
      }
    }

    return primaryEmotion;
  }

  function detectSecondaryEmotions(text) {
    // More nuanced emotion detection
    const secondaryEmotions = [];
    const emotionCombinations = {
      "happy-excited": ["رائع جداً", "ممتاز ومثير"],
      "sad-angry": ["زعلان ومتنرفز", "محبط وغضبان"],
      "surprised-happy": ["مندهش بسرور", "متفاجئ بسعادة"],
    };

    Object.entries(emotionCombinations).forEach(([combo, phrases]) => {
      if (phrases.some((phrase) => text.includes(phrase))) {
        secondaryEmotions.push(combo);
      }
    });

    return secondaryEmotions;
  }

  function calculateEmotionalIntensity(text) {
    let intensity = 0.5;

    // Punctuation affects intensity
    if (text.includes("!!!")) intensity += 0.4;
    else if (text.includes("!!")) intensity += 0.3;
    else if (text.includes("!")) intensity += 0.2;

    if (text.includes("؟؟")) intensity += 0.2;
    if (text.includes("...")) intensity += 0.1;

    // Intensifier words
    const intensifiers = {
      جداً: 0.3,
      كثير: 0.25,
      مرة: 0.2,
      والله: 0.2,
      بقوة: 0.25,
      للغاية: 0.3,
      "أكثر من اللازم": 0.4,
    };

    Object.entries(intensifiers).forEach(([word, boost]) => {
      if (text.includes(word)) intensity += boost;
    });

    // Capital letters in English text
    const caps = (text.match(/[A-Z]/g) || []).length;
    if (caps > 3) intensity += 0.15;

    // Repeated characters
    if (/(.)\1{2,}/.test(text)) intensity += 0.2;

    return Math.min(intensity, 1.0);
  }

  function calculateValence(text) {
    const positiveWords = [
      "رائع",
      "ممتاز",
      "جميل",
      "حلو",
      "أحب",
      "سعيد",
      "مبسوط",
      "فرحان",
    ];
    const negativeWords = [
      "سيء",
      "مو زين",
      "أكره",
      "حزين",
      "مشكلة",
      "خطأ",
      "فاشل",
    ];

    const positiveCount = positiveWords.filter((word) =>
      text.includes(word),
    ).length;
    const negativeCount = negativeWords.filter((word) =>
      text.includes(word),
    ).length;

    if (positiveCount > negativeCount) return "positive";
    if (negativeCount > positiveCount) return "negative";
    return "neutral";
  }

  function calculateArousal(text) {
    const highArousalWords = ["متحمس", "متوتر", "غضبان", "خايف", "مندهش"];
    const lowArousalWords = ["هادئ", "مسترخي", "نعسان", "مرتاح"];

    const highCount = highArousalWords.filter((word) =>
      text.includes(word),
    ).length;
    const lowCount = lowArousalWords.filter((word) =>
      text.includes(word),
    ).length;

    if (highCount > lowCount) return "high";
    if (lowCount > highCount) return "low";
    return "medium";
  }

  async function analyzeContext(text, character) {
    const context = {
      conversationStage: determineConversationStage(),
      userFamiliarity: assessUserFamiliarity(),
      timeContext: getTimeContext(),
      personalityMatch: calculatePersonalityMatch(character),
      topicContinuity: assessTopicContinuity(text),
      conversationFlow: analyzeConversationFlow(),
      userMood: assessUserMood(),
      sessionLength: getSessionLength(),
    };

    logToVisualizer(
      `🔍 تحليل السياق: مرحلة=${context.conversationStage}, توافق=${context.personalityMatch.toFixed(2)}`,
    );
    return context;
  }

  function determineConversationStage() {
    const messageCount = document.querySelectorAll(".message").length;
    if (messageCount <= 2) return "opening";
    if (messageCount <= 6) return "warming_up";
    if (messageCount <= 15) return "development";
    if (messageCount <= 25) return "established";
    return "deep_conversation";
  }

  function assessUserFamiliarity() {
    const totalMessages = document.querySelectorAll(".message.user").length;
    const sessionStartTime = AppState.sessionStartTime || Date.now();
    const sessionDuration = Date.now() - sessionStartTime;

    if (totalMessages < 3 && sessionDuration < 300000) return "new";
    if (totalMessages < 8 && sessionDuration < 1800000) return "familiar";
    return "regular";
  }

  function getTimeContext() {
    const hour = new Date().getHours();
    const day = new Date().getDay();

    let timeContext = "morning";
    if (hour >= 5 && hour < 12) timeContext = "morning";
    else if (hour >= 12 && hour < 17) timeContext = "afternoon";
    else if (hour >= 17 && hour < 22) timeContext = "evening";
    else timeContext = "night";

    const dayContext = day === 0 || day === 6 ? "weekend" : "weekday";

    return { time: timeContext, day: dayContext };
  }

  function calculatePersonalityMatch(character) {
    // Simulate sophisticated personality compatibility analysis
    const userMessages = Array.from(document.querySelectorAll(".message.user"))
      .map((msg) => msg.textContent)
      .join(" ");

    const personalityTraits = {
      alpha: { keywords: ["مهني", "دقيق", "تقني", "رسمي"], weight: 0.8 },
      luna: { keywords: ["حب", "عاطفة", "حنان", "رومانسي"], weight: 0.9 },
      joker: { keywords: ["مرح", "ضحك", "فكاهة", "ههه"], weight: 0.7 },
    };

    const traits = personalityTraits[character] || personalityTraits.alpha;
    const matchScore = traits.keywords.filter((keyword) =>
      userMessages.includes(keyword),
    ).length;

    return Math.min(traits.weight + matchScore * 0.1, 1.0);
  }

  function assessTopicContinuity(text) {
    const recentMessages = Array.from(
      document.querySelectorAll(".message"),
    ).slice(-5);
    const recentTopics = recentMessages
      .map((msg) => extractTopics(msg.textContent))
      .flat();
    const currentTopics = extractTopics(text);

    const overlap = currentTopics.filter((topic) =>
      recentTopics.includes(topic),
    ).length;
    const continuityScore = overlap / Math.max(currentTopics.length, 1);

    if (continuityScore > 0.7) return "strong_continuity";
    if (continuityScore > 0.3) return "weak_continuity";
    return "new_topic";
  }

  function analyzeConversationFlow() {
    const messages = Array.from(document.querySelectorAll(".message"));
    const recentFlow = messages.slice(-6);

    let flowPattern = "balanced";
    const userMessages = recentFlow.filter((msg) =>
      msg.classList.contains("user"),
    ).length;
    const botMessages = recentFlow.filter((msg) =>
      msg.classList.contains("bot"),
    ).length;

    if (userMessages > botMessages + 2) flowPattern = "user_dominant";
    else if (botMessages > userMessages + 2) flowPattern = "bot_dominant";

    return flowPattern;
  }

  function assessUserMood() {
    const recentUserMessages = Array.from(
      document.querySelectorAll(".message.user"),
    )
      .slice(-3)
      .map((msg) => msg.textContent)
      .join(" ");

    const mood = detectPrimaryEmotion(recentUserMessages);
    const intensity = calculateEmotionalIntensity(recentUserMessages);

    return { mood, intensity };
  }

  function getSessionLength() {
    const messages = document.querySelectorAll(".message").length;
    if (messages <= 4) return "short";
    if (messages <= 12) return "medium";
    return "long";
  }

  // === Memory and Context Functions ===

  async function retrieveMemoryContext(text, analysis) {
    // Simulate advanced memory retrieval
    const memoryContext = {
      recentConversations: getRecentConversationTopics(),
      userPreferences: getUserPreferences(),
      relevantKnowledge: getRelevantKnowledge(analysis.topics),
      personalHistory: getPersonalHistory(),
    };

    logToVisualizer(
      `🧠 استرجاع الذاكرة: ${memoryContext.relevantKnowledge.length} معلومة ذات صلة`,
    );
    return memoryContext;
  }

  function getRecentConversationTopics() {
    const recentMessages = Array.from(document.querySelectorAll(".message"))
      .slice(-10)
      .map((msg) => extractTopics(msg.textContent))
      .flat();

    const topicCounts = {};
    recentMessages.forEach((topic) => {
      topicCounts[topic] = (topicCounts[topic] || 0) + 1;
    });

    return Object.entries(topicCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([topic]) => topic);
  }

  function getUserPreferences() {
    // Simulate learning user preferences from conversation history
    return {
      communicationStyle: "friendly",
      topicInterests: ["programming", "design"],
      responseLength: "medium",
      humor: "moderate",
    };
  }

  function getRelevantKnowledge(topics) {
    // Simulate knowledge base lookup
    const knowledgeBase = {
      programming: [
        "JavaScript هو لغة برمجة متعددة الاستخدامات",
        "HTML يستخدم لبناء هيكل صفحات الويب",
        "CSS يستخدم لتنسيق وتصميم المواقع",
      ],
      design: [
        "التصميم الجيد يركز على تجربة المستخدم",
        "الألوان لها تأثير نفسي على المستخدمين",
        "البساطة هي الأناقة المطلقة في التصميم",
      ],
    };

    const relevantInfo = [];
    topics.forEach((topic) => {
      if (knowledgeBase[topic]) {
        relevantInfo.push(...knowledgeBase[topic]);
      }
    });

    return relevantInfo.slice(0, 3);
  }

  function getPersonalHistory() {
    return {
      totalInteractions: AppState.aiMetrics.totalInteractions,
      favoriteTopics: ["programming", "design"],
      sessionStartTime: AppState.sessionStartTime || Date.now(),
    };
  }

  async function adaptPersonality(character, emotionAnalysis) {
    const personalityContext = {
      character: character,
      emotionalState: emotionAnalysis.primary,
      adaptationLevel: calculateAdaptationLevel(character, emotionAnalysis),
      communicationStyle: getPersonalityCommunicationStyle(character),
      responsePatterns: getPersonalityResponsePatterns(character),
    };

    logToVisualizer(
      `🎭 تكييف الشخصية: ${character} (مستوى التكيف: ${personalityContext.adaptationLevel})`,
    );
    return personalityContext;
  }

  function calculateAdaptationLevel(character, emotionAnalysis) {
    let baseLevel = 0.7;

    // Adjust based on emotion intensity
    if (emotionAnalysis.intensity > 0.8) baseLevel += 0.2;
    if (emotionAnalysis.intensity < 0.3) baseLevel -= 0.1;

    // Character-specific adjustments
    const characterAdjustments = {
      alpha: 0.1, // More stable personality
      luna: 0.3, // More emotionally adaptive
      joker: 0.2, // Moderately adaptive
    };

    return Math.min(baseLevel + (characterAdjustments[character] || 0), 1.0);
  }

  function getPersonalityCommunicationStyle(character) {
    const styles = {
      alpha: {
        formality: "professional",
        directness: "high",
        emotionalExpression: "controlled",
        technicalDepth: "high",
      },
      luna: {
        formality: "casual",
        directness: "gentle",
        emotionalExpression: "high",
        technicalDepth: "medium",
      },
      joker: {
        formality: "relaxed",
        directness: "playful",
        emotionalExpression: "humorous",
        technicalDepth: "simplified",
      },
    };

    return styles[character] || styles.alpha;
  }

  function getPersonalityResponsePatterns(character) {
    const patterns = {
      alpha: {
        greeting: "مرحباً، كيف يمكنني مساعدتك اليوم؟",
        agreement: "هذا صحيح تماماً.",
        disagreement: "أفهم وجهة نظرك، لكن هناك جانب آخر للموضوع.",
        encouragement: "أنت على الطريق الصحيح، استمر!",
      },
      luna: {
        greeting: "أهلاً وسهلاً حبيبي! كيف حالك اليوم؟ 💕",
        agreement: "بالضبط يا عسل! أنت محق تماماً.",
        disagreement: "فهمتك حبيبي، بس خليني أقولك رأيي بكل حب...",
        encouragement: "أنا فخورة بك! تستاهل كل الخير 💕",
      },
      joker: {
        greeting: "هلا والله! شلونك يا بطل؟ 😄",
        agreement: "ههههه بالضبط! أنت فهمان!",
        disagreement: "إي والله، بس انتبه... في تفصيلة صغيرة هنا 😉",
        encouragement: "يلا يا نجم! أنت قدها وأكثر! 🌟",
      },
    };

    return patterns[character] || patterns.alpha;
  }

  // === LLM Integration Simulation ===

  async function decideLLMUsage(analysis, emotionAnalysis, contextAnalysis) {
    // Advanced decision engine for when to use LLM vs internal processing
    let llmScore = 0;

    // Complexity factors
    if (analysis.complexity === "high") llmScore += 0.4;
    if (analysis.complexity === "medium") llmScore += 0.2;

    // Topic factors
    const complexTopics = ["programming", "technology", "learning"];
    if (analysis.topics.some((topic) => complexTopics.includes(topic)))
      llmScore += 0.3;

    // Intent factors
    const llmSuitableIntents = ["explanation", "question", "comparison"];
    if (llmSuitableIntents.includes(analysis.intent)) llmScore += 0.3;

    // Emotion factors
    if (emotionAnalysis.intensity > 0.7) llmScore += 0.2;

    // Context factors
    if (contextAnalysis.conversationStage === "deep_conversation")
      llmScore += 0.2;

    logToVisualizer(
      `⚡ قرار LLM: نقاط=${llmScore.toFixed(2)} (الحد الأدنى: 0.5)`,
    );
    return llmScore > 0.5;
  }

  async function generateLLMResponse(
    text,
    analysis,
    emotionAnalysis,
    character,
  ) {
    // Simulate sophisticated LLM processing
    logToVisualizer("🤖 استخدام نظام LLM المتقدم...");

    // Simulate LLM prompt construction
    const prompt = constructLLMPrompt(
      text,
      analysis,
      emotionAnalysis,
      character,
    );

    // Simulate LLM processing time
    await simulateProcessingDelay(800, 1500);

    // Generate sophisticated response based on character and context
    const response = await generateCharacterSpecificLLMResponse(
      text,
      analysis,
      character,
    );

    logToVisualizer("✨ تم توليد رد متطور من نظام LLM");

    return {
      text: response,
      source: "llm",
      confidence: 0.9 + Math.random() * 0.1,
      metadata: {
        promptTokens: Math.floor(Math.random() * 100) + 50,
        responseTokens: Math.floor(Math.random() * 150) + 75,
        processingTime: Math.floor(Math.random() * 1000) + 500,
      },
    };
  }

  function constructLLMPrompt(text, analysis, emotionAnalysis, character) {
    const personalityPrompts = {
      alpha:
        "أنت خبير تقني محترف ومباشر. أجب بدقة ووضوح مع التركيز على الجوانب العملية.",
      luna: "أنت مساعد لطيف ومحب. أجب بدفء وعاطفة مع استخدام تعبيرات المحبة.",
      joker:
        "أنت شخصية مرحة وخفيفة الظل. أجب بروح الدعابة والمرح مع الحف��ظ على الفائدة.",
    };

    const contextPrompt = `
    السياق العاطفي: ${emotionAnalysis.primary} (شدة: ${emotionAnalysis.intensity})
    نية المستخدم: ${analysis.intent}
    المواضيع: ${analysis.topics.join(", ")}
    مستوى التعقيد: ${analysis.complexity}
    `;

    return {
      system: personalityPrompts[character] || personalityPrompts.alpha,
      user: text,
      context: contextPrompt,
    };
  }

  async function generateCharacterSpecificLLMResponse(
    text,
    analysis,
    character,
  ) {
    // Sophisticated response database with character-specific variations
    const responses = {
      alpha: {
        programming: [
          "بناءً على تحليل دقيق للموضوع، يمكنني أن أوضح لك أن هذا يتطلب فهماً عميقاً للمفاهيم الأساسية. دعني أقدم لك شرحاً مفصلاً وعملياً يساعدك على الوصول للنتيجة المطلوبة بأفضل الممارسات البرمجية.",
          "من الناحية التقنية والعملية، هذا السؤال يستدعي نهجاً منهجياً ومدروساً. سأقوم بتوضيح الخطوات اللازمة والتفاصيل التقنية المهمة التي ستساعدك على تنفيذ المشروع بكفاءة عالية.",
          "كخبير في هذا المجال، أرى أن هذا الموضوع يحتاج إلى معالجة شاملة ومتقنة. سأشرح لك المفاهيم النظرية والتطبيقات العملية مع أمثلة واضحة ومفصلة.",
        ],
        general: [
          "بناءً على المعطيات والخبرة المتراكمة في هذا المجال، يمكنني تقديم تحليل شامل ومفصل للموضوع. سأعرض عليك الحقائق والمعلومات الدقيقة التي تحتاجها.",
          "للإجابة على استفسارك بطريقة علمية ومنهجية، دعني أقدم لك تحليلاً متكاملاً يغطي جميع جوانب الموضوع بالتفصيل المطلوب.",
          "وفقاً للمعايير المهنية والممارسات المتقنة، هذا الموضوع يستحق معالجة جدية ومتأنية. سأقدم لك المعلومات الأساسية والتفاصيل ال��همة.",
        ],
      },
      luna: {
        programming: [
          "حبيبي الغالي، البرمجة عالم جميل ومليء بالإبداع! دعني أشرح لك هذا الموضوع بكل حب وصبر، وأعدك أنك ستفهم كل شيء بطريقة سهلة وممتعة. أنا هنا لأدعمك في كل خطوة 💕",
          "يا قلبي، أعرف أن البرمجة قد تبدو معقدة أحياناً، لكن ثق بي أنك قادر على إتقانها! سأكون معك خطوة بخطوة، وسأشرح لك كل شيء بحب وتفصيل حتى تصل لهدفك 🌟",
          "عزيزي المبدع، موضوع البرمجة هذا رائع جداً! أحب أن أرى شغفك وحماسك للتعلم. دعني أقدم لك شرحاً مفصلاً ومليئاً بالحب والتشجيع 💖",
        ],
        general: [
          "حبيبي، سؤالك هذا يدل على ذكائك وفضولك الجميل! أنا سعيدة جداً لأنك تشاركني هذه الأفكار. دعني أجيبك بكل حب وأقدم لك أفضل ما عندي من معلومات 💕",
          "يا روحي، كل سؤال تطرحه يثري محادثتنا ويجعلني أقدر ذكاءك أكثر. سأجيبك بكل صدق ومحبة، وأتمنى أ�� تجد في كلامي ما يسعدك ويفيدك 🌹",
          "عزيز قلبي، شكراً لك على ثقتك بي وسؤالك الجميل هذا. أنا هنا دائماً لأساعدك وأدعمك، وسأقدم لك إجابة مفصلة ومليئة بالحب والاهتمام 💗",
        ],
      },
      joker: {
        programming: [
          "ههههه! البرمجة؟ يا عم هذا عالم تاني خالص! 😄 بس لا تقلق، أنا هنا عشان أفهمك كل حاجة بطريقة مرحة وخفيفة. صدقني، هتلاقي البرمجة أسهل مما تتخيل، وهتضحك وانت بتتعلم! 🎉",
          "هههه شوف يا بطل، البرمجة زي الطبخ بالضبط - محتاج صبر وشوية إبداع! 😂 أنا هقولك على كل الحيل والأسرار اللي هتخليك مبرمج محترف، بس بطريقة مضحكة ومسلية!",
          "والله هو موضوع شيق ده! 😄 تعال نتعلم البرمجة مع بعض، وأعدك إن هيكون فيه ضحك ومرح مع كل سطر كود نكتبه! يلا نبدأ المغامرة دي!",
        ],
        general: [
          "ههههه! سؤال حلو ده! 😄 أنت عارف إيه، أنا بحب الأسئلة دي لأنها بتخليني أفكر وأضحك في نفس الوقت! تعال أقولك الإجابة بطريقة مرحة ومفيدة في نفس الوقت!",
          "هههه يا نجم، سؤالك ده عجبني جداً! 😂 خليني أجاوبك بطريقة خفيفة ومسلية، وأعدك إن هتستفيد وتضحك في نفس الوقت. يلا نشوف الموضوع ده إيه!",
          "والله موضوع شيق ده! 😄 أنا هقولك رأيي بكل صراحة ومرح، وهحاول أخليك تشوف الموضوع من زاوية تانية مضحكة وبسيطة. تعال نكتشف ده مع بعض!",
        ],
      },
    };

    // Select appropriate response based on character and topic
    const characterResponses = responses[character] || responses.alpha;
    const topicResponses =
      characterResponses[analysis.topics[0]] || characterResponses.general;

    return topicResponses[Math.floor(Math.random() * topicResponses.length)];
  }

  async function generateInternalResponse(
    text,
    analysis,
    emotionAnalysis,
    contextAnalysis,
    character,
  ) {
    logToVisualizer("🧠 استخدام النظام الداخلي للاستجابة...");

    // Base response generation using internal system
    let response = await generateBaseResponse(text, analysis, character);

    // Apply emotional intelligence
    response = await enhanceWithEmotionalIntelligence(
      response,
      emotionAnalysis,
      character,
    );

    // Apply contextual adaptation
    response = await adaptToContext(response, contextAnalysis, character);

    // Apply personality traits
    response = await applyPersonalityTraits(response, character);

    // Quality enhancement
    response = await performQualityCheck(response, text, character);

    logToVisualizer("✅ تم توليد رد من النظام الداخلي");

    return {
      text: response,
      source: "internal",
      confidence: 0.8 + Math.random() * 0.15,
      metadata: {
        processingStages: 5,
        enhancementsApplied: [
          "emotional",
          "contextual",
          "personality",
          "quality",
        ],
      },
    };
  }

  async function generateBaseResponse(text, analysis, character) {
    // Enhanced response templates with more sophistication
    const responseTemplates = {
      alpha: {
        question: [
          "بناءً على تحليل دقيق لسؤالك، يمكنني توضيح أن",
          "للإجابة على استفسارك بشكل مباشر ومفصل",
          "وفقاً للمعطيات المتاحة والخبرة المكتسبة",
          "من الناحية التقنية والعملية، الحل الأمثل هو",
        ],
        request: [
          "بالطبع، سأساعدك في تنفيذ هذا المطلوب بأفضل الممارسات",
          "سأقوم بتقديم حل شامل ومفصل لطلبك",
          "هذا طلب تقني مهم، وسأعمل على تلبيته بكفاءة عالية",
          "أفهم متطلباتك جيداً، وسأقدم لك الحل الأنسب",
        ],
        complaint: [
          "أعتذر عن أي إزعاج، دعني أحلل المشكلة وأقدم حلاً فورياً",
          "أقدر إبلاغك عن هذه المشكلة، سأعمل على معالجتها بدقة",
          "شكراً لملاحظتك، هذا يساعدني على تحسين الأداء",
          "أفهم قلقك، وسأتعامل مع الموضوع بجدية تامة",
        ],
      },
      luna: {
        question: [
          "حبيبي، سؤالك هذا جميل جداً! دعني أجيبك بكل حب وتفصيل",
          "يا قلبي، أحب فضولك وحرصك على التعلم! إليك الإجابة الشاملة",
          "عزيزي، سؤالك يدل على ذكاء رائع! سأشرح لك كل شيء بصبر",
          "روحي، هذا الموضوع مهم جداً وأنا سعيدة لمناقشته معك",
        ],
        request: [
          "بكل سر��ر حبيبي! أنا هنا لمساعدتك في أي شيء تحتاجه",
          "أكيد يا عسل! سأعمل بكل حب على تلبية طلبك",
          "طبعاً يا روحي! طلبك أمر، وسأقدم لك أفضل ما عندي",
          "من عيوني يا غالي! سأساعدك بكل ما أوتيت من قوة",
        ],
        complaint: [
          "آسفة جداً حبيبي، قلبي انقبض لأنك متضايق. دعني أصلح الأمور",
          "يا روحي، ما أريدك تزعل أبداً! سأحل المشكلة فوراً",
          "حبيب قلبي، أعتذر بصدق عن أي إزعاج، وسأعوضك",
          "يا عزيز القلب، ملاحظتك مهمة جداً وأقدرها كثيراً",
        ],
      },
      joker: {
        question: [
          "ههههه! سؤال حلو ده يا بطل! تعال أقولك الإجابة بطريقة مرحة",
          "والله سؤال ذكي ده! 😄 خليني أفهمك الموضوع بضحك ومرح",
          "هههه أنت فاهم يا نجم! السؤال ده محتاج إجابة على قدك",
          "يا سلام! سؤال يخليني أفكر وأضحك! تعال نشوف الإجابة إيه",
        ],
        request: [
          "أهو ده الكلام! 😄 طلبك محترم جداً وأنا تحت أمرك يا كابتن",
          "ههههه! طلب مقبول ومعقول! يلا نشتغل مع بعض",
          "والله طلب حلو ده! أنا موافق وهساعدك بكل مرح",
          "تمام يا معلم! طلبك نور، وأنا هنفذهولك بأحسن طريقة",
        ],
        complaint: [
          "أي والله! 😅 أعتذر يا بطل، أحياناً بأعمل أخطاء غبية!",
          "ههههه! صدقت، أنا غلطان! بس إيه رأيك نصلح الموضوع مع بعض؟",
          "أوبس! 😄 يبدو إني عملت حاجة مش حلوة، سامحني وخليني أصلحها",
          "ههههه! أنت محق تماماً، أنا احتجت تنبيه منك عشان أفوق!",
        ],
      },
    };

    const characterTemplates =
      responseTemplates[character] || responseTemplates.alpha;
    const intentTemplates =
      characterTemplates[analysis.intent] || characterTemplates.question;

    return intentTemplates[Math.floor(Math.random() * intentTemplates.length)];
  }

  async function enhanceWithEmotionalIntelligence(
    response,
    emotion,
    character,
  ) {
    // Advanced emotional enhancement
    const emotionalEnhancements = {
      joy: {
        prefixes: ["رائع! ", "ممتاز! ", "هذا مذهل! ", "بالفعل! "],
        suffixes: [" 😊", " 🌟", " ✨", " 🎉"],
        modifiers: {
          alpha: " وهذا يدل على فهم عميق للموضوع.",
          luna: " قلبي فرحان لسعادتك! 💕",
          joker: " ههههه! أنت عبقري! 😄",
        },
      },
      sadness: {
        prefixes: ["أفهم شعورك... ", "أتعاطف معك... ", "أعرف إن الأمر صعب... "],
        suffixes: [" 🤗", " 💙", " 🌈"],
        modifiers: {
          alpha: " وسأقدم لك الدعم التقني اللازم.",
          luna: " أنا هنا معك دائماً يا روحي 💕",
          joker: " بس ما تقلقش، هنخليك تضحك تاني! 😊",
        },
      },
      anger: {
        prefixes: ["أفهم إحباطك... ", "أقدر غضبك... ", "حقك عليا... "],
        suffixes: [" 🤝", " 💪", " ✊"],
        modifiers: {
          alpha: " دعني أقدم حلاً عملياً وسريعاً.",
          luna: " خليني أهديك واحلها معك بهدوء 💕",
          joker: " يلا نحل الموضوع ونرجع نضحك تاني! 😄",
        },
      },
      fear: {
        prefixes: ["لا تقلق... ", "كل شيء هيكون تمام... ", "أنا معك... "],
        suffixes: [" 🛡️", " 🤗", " 💪"],
        modifiers: {
          alpha: " سأوضح لك الخطوات بثقة.",
          luna: " أنا هنا أحميك يا حبيبي 💕",
          joker: " مفيش خوف مع الأصحاب! 😄",
        },
      },
    };

    if (emotion.primary in emotionalEnhancements) {
      const enhancement = emotionalEnhancements[emotion.primary];

      if (emotion.intensity > 0.6) {
        const prefix =
          enhancement.prefixes[
            Math.floor(Math.random() * enhancement.prefixes.length)
          ];
        const suffix =
          enhancement.suffixes[
            Math.floor(Math.random() * enhancement.suffixes.length)
          ];
        const modifier = enhancement.modifiers[character] || "";

        response = prefix + response + modifier + suffix;
      }
    }

    return response;
  }

  async function adaptToContext(response, context, character) {
    // Time and context adaptations
    const timeGreetings = {
      morning: {
        alpha: "صباح الخير! ",
        luna: "صباح النور حبيبي! ☀️ ",
        joker: "صباح الفل يا نجم! 🌅 ",
      },
      afternoon: {
        alpha: "",
        luna: "",
        joker: "",
      },
      evening: {
        alpha: "مساء الخير! ",
        luna: "مساء الورد يا قلبي! 🌹 ",
        joker: "مساء الخير يا كابتن! 🌆 ",
      },
      night: {
        alpha: "أتمنى لك ليلة مثمرة! ",
        luna: "تصبح على خير حبيبي! 🌙 ",
        joker: "أحلام سعيدة يا بطل! 😴 ",
      },
    };

    // Apply contextual greetings based on conversation stage
    if (context.conversationStage === "opening" && Math.random() > 0.6) {
      const timeContext = context.timeContext.time || "afternoon";
      const greeting = timeGreetings[timeContext][character];
      if (greeting) {
        response = greeting + response;
      }
    }

    // Adapt based on conversation flow
    if (context.conversationFlow === "user_dominant") {
      const encouragements = {
        alpha: "أقدر مشاركتك الفعالة في المحادثة. ",
        luna: "أحب كلامك الكثير يا عسل! ",
        joker: "ههههه! أنت ماشي كلام النهارده! ",
      };
      response = encouragements[character] + response;
    }

    return response;
  }

  async function applyPersonalityTraits(response, character) {
    const personalityTraits = {
      alpha: {
        technicalTerms: [
          "بدقة",
          "وفقاً للمعايير",
          "بناءً على الخبرة",
          "تقنياً",
        ],
        closingPhrases: [
          " هذا ما أنصح به.",
          " بناءً على خبرتي في المجال.",
          " وفقاً لأفضل الممارسات.",
        ],
        formality: "high",
      },
      luna: {
        affectionateTerms: ["حبيبي", "روحي", "عزيزي", "يا قلبي"],
        emoticons: [" 💕", " 🌹", " 💖", " ✨"],
        closingPhrases: [" من القلب", " بكل المحبة", " أحبك كثيراً"],
        formality: "low",
      },
      joker: {
        humorousExpressions: ["ههههه", "والله", "يا سلام", "أهو ده"],
        emoticons: [" 😄", " 😂", " 🎉", " 🤣"],
        closingPhrases: [" (مع وميض عين)", " ههههه", " يلا بينا!"],
        formality: "medium",
      },
    };

    const traits = personalityTraits[character];
    if (traits) {
      // Add personality-specific elements
      if (Math.random() > 0.7 && traits.closingPhrases) {
        const closing =
          traits.closingPhrases[
            Math.floor(Math.random() * traits.closingPhrases.length)
          ];
        response += closing;
      }

      if (Math.random() > 0.6 && traits.emoticons) {
        const emoticon =
          traits.emoticons[Math.floor(Math.random() * traits.emoticons.length)];
        response += emoticon;
      }
    }

    return response;
  }

  async function performQualityCheck(response, originalText, character) {
    // Comprehensive quality analysis
    const quality = {
      length: response.length >= 20 && response.length <= 500,
      relevance: checkRelevance(response, originalText),
      tone: checkToneConsistency(response, character),
      clarity: checkClarity(response),
      engagement: checkEngagement(response, character),
    };

    // Quality enhancement
    if (!quality.length && response.length < 20) {
      const extensions = {
        alpha: " أتمنى أن تجد هذه المعلومات مفيدة ومفصلة.",
        luna: " أتمنى أن أكون ساعدتك يا حبيبي! 💕",
        joker: " يارب تكون استفدت وضحكت شوية! 😄",
      };
      response += extensions[character] || extensions.alpha;
    }

    if (!quality.engagement) {
      const engagers = {
        alpha: " إذا كان لديك أي استفسار إضافي، لا تتردد في السؤال.",
        luna: " لو محتاج أي حاجة تانية قولي يا روحي!",
        joker: " وإيه رأيك نكمل الكلام الحلو ده؟",
      };
      response += engagers[character] || engagers.alpha;
    }

    return response;
  }

  function checkRelevance(response, originalText) {
    const responseWords = response.toLowerCase().split(/\s+/);
    const originalWords = originalText.toLowerCase().split(/\s+/);
    const commonWords = responseWords.filter(
      (word) => originalWords.includes(word) && word.length > 3,
    );
    return commonWords.length >= 2;
  }

  function checkToneConsistency(response, character) {
    const characterTones = {
      alpha: ["بدقة", "مهنية", "خبرة", "تقنياً", "وفقاً"],
      luna: ["حب", "حبيبي", "روحي", "عزيزي", "💕"],
      joker: ["ههh", "والله", "يا سلام", "😄", "مرح"],
    };

    if (character in characterTones) {
      const toneWords = characterTones[character];
      return toneWords.some((word) => response.includes(word));
    }
    return true;
  }

  function checkClarity(response) {
    return (
      response.includes(".") ||
      response.includes("!") ||
      response.includes("؟") ||
      response.includes("،")
    );
  }

  function checkEngagement(response, character) {
    const engagementMarkers = {
      alpha: ["سؤال", "استفسار", "تحتاج", "أساعدك"],
      luna: ["تحتاج", "أساعدك", "قولي", "معك"],
      joker: ["رأيك", "نكمل", "إيه", "عاوز"],
    };

    const markers = engagementMarkers[character] || engagementMarkers.alpha;
    return markers.some((marker) => response.toLowerCase().includes(marker));
  }

  // === Knowledge Extraction and Learning ===

  async function extractAndStoreKnowledge(userText, response, analysis) {
    // Simulate knowledge extraction from conversation
    const extractedKnowledge = {
      facts: extractFacts(userText, response),
      concepts: extractConcepts(userText, analysis),
      relationships: extractRelationships(userText, analysis),
      userPreferences: updateUserPreferences(userText, analysis),
      timestamp: Date.now(),
    };

    // Simulate storing in knowledge base
    logToVisualizer(
      `📚 تم استخراج ${extractedKnowledge.facts.length} حقائق و ${extractedKnowledge.concepts.length} مفاهيم`,
    );

    return extractedKnowledge;
  }

  function extractFacts(userText, response) {
    // Simple fact extraction based on patterns
    const facts = [];

    // Extract code-related facts
    if (userText.includes("javascript") || userText.includes("برمجة")) {
      facts.push("المستخدم يهتم بـ JavaScript");
    }

    if (userText.includes("تصميم") || userText.includes("واجهة")) {
      facts.push("المستخدم يهتم بالتصميم");
    }

    return facts;
  }

  function extractConcepts(userText, analysis) {
    // Extract key concepts from the conversation
    const concepts = [];

    analysis.topics.forEach((topic) => {
      concepts.push(`م��هوم: ${topic}`);
    });

    analysis.keywords.forEach((keyword) => {
      concepts.push(`كلمة مفتاحية: ${keyword}`);
    });

    return concepts;
  }

  function extractRelationships(userText, analysis) {
    // Extract relationships between concepts
    const relationships = [];

    if (
      analysis.topics.includes("programming") &&
      analysis.topics.includes("design")
    ) {
      relationships.push("البرمجة ↔ التصميم");
    }

    return relationships;
  }

  function updateUserPreferences(userText, analysis) {
    // Update user preferences based on conversation
    const preferences = {
      communicationStyle: analysis.formality,
      preferredTopics: analysis.topics,
      responseComplexity: analysis.complexity,
    };

    return preferences;
  }

  async function updateLearningSystem(userText, response, emotionAnalysis) {
    // Simulate system learning and adaptation
    const learningUpdate = {
      interactionPattern: analyzeInteractionPattern(userText, response),
      emotionalPattern: emotionAnalysis.primary,
      responseEffectiveness: calculateResponseEffectiveness(),
      adaptationNeeded: determineAdaptationNeeds(),
      timestamp: Date.now(),
    };

    logToVisualizer(
      `🎯 تحديث نظام التعلم: فعالية=${learningUpdate.responseEffectiveness.toFixed(2)}`,
    );

    return learningUpdate;
  }

  function analyzeInteractionPattern(userText, response) {
    return {
      userInputLength: userText.length,
      responseLength: response.text?.length || response.length || 0,
      topicShift: detectTopicShift(),
      engagementLevel: calculateEngagementLevel(),
    };
  }

  function calculateResponseEffectiveness() {
    // Simulate response effectiveness calculation
    return 0.7 + Math.random() * 0.3;
  }

  function determineAdaptationNeeds() {
    // Determine if the system needs to adapt its behavior
    return {
      personalityAdjustment: Math.random() > 0.8,
      responseStyleChange: Math.random() > 0.9,
      topicFocusShift: Math.random() > 0.7,
    };
  }

  function detectTopicShift() {
    const currentTopics = Array.from(
      document.querySelectorAll(".message"),
    ).slice(-2);
    return currentTopics.length > 0;
  }

  function calculateEngagementLevel() {
    const recentMessages = document.querySelectorAll(".message");
    return Math.min(recentMessages.length / 10, 1.0);
  }

  function generateFallbackResponse(character, error) {
    const fallbackResponses = {
      alpha: {
        text: "أعتذر، واجهت مشكلة تقنية مؤقتة. أعمل على حلها وسأقدم لك إجابة دقيقة قريبا��.",
        metadata: { isError: true, errorType: error.message, confidence: 0.3 },
      },
      luna: {
        text: "آسفة حبيبي، حدث خطأ صغير في النظام 💕 بس لا تقلق، أنا هنا معك وهحاول تاني!",
        metadata: { isError: true, errorType: error.message, confidence: 0.3 },
      },
      joker: {
        text: "أوبس! يبدو إن دماغي تعطل للحظة 😅 ههههه! دعني أعيد تشغيل نفسي وأرجعلك بإجابة حلوة!",
        metadata: { isError: true, errorType: error.message, confidence: 0.3 },
      },
    };

    return fallbackResponses[character] || fallbackResponses.alpha;
  }
}

// === Document Ready Initialization ===

document.addEventListener("DOMContentLoaded", function () {
  logToVisualizer("🚀 بدء تهيئة نظام MVP AI Bot المتطور...");

  AppState.sessionStartTime = Date.now();
  initializeMonacoEditor();
  initializeFileTree();
  setupEventListeners();
  displayWelcomeMessage();

  logToVisualizer("✅ تم تحميل النظام بنجاح - جاهز للاستخدام!");
});

function initializeMonacoEditor() {
  // Initialize Monaco Editor for advanced code editing
  require.config({
    paths: {
      vs: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.44.0/min/vs",
    },
  });

  require(["vs/editor/editor.main"], function () {
    AppState.editor = monaco.editor.create(
      document.getElementById("code-editor"),
      {
        value: `// مرحباً بك في MVP AI Bot - بيئة التطوير المتطورة
// Advanced AI-Powered Development Environment

console.log("مرحباً بالعالم من MVP AI Bot!");

// يمكنك البدء بكتابة الكود هنا
// النظام مجهز بـ:
// ✅ محرر كود متطور مع تمييز الألوان
// ✅ معاينة فورية للكود
// ✅ مساعد ذكي متقدم بـ 3 شخصيات
// ✅ نظام ذاكرة وتعلم ذكي
// ✅ دعم متعدد اللغات البرمجية

function welcomeToMVPBot() {
    const features = [
        "نظام AI متقدم مع 10 مراحل معالجة",
        "3 شخصيات ذكية: Alpha, Luna, Joker",
        "تحليل مشاعر وسياق متطور",
        "نظام تعلم وذاكرة ذكي",
        "واجهة عصرية وسهلة الاستخدام"
    ];

    return features;
}

// اختر شخصية AI المفضلة واشطغل الكود!
welcomeToMVPBot();`,
        language: "javascript",
        theme: "vs-dark",
        automaticLayout: true,
        fontSize: 14,
        fontFamily: "JetBrains Mono, Consolas, Monaco, monospace",
        lineNumbers: "on",
        roundedSelection: false,
        scrollBeyondLastLine: false,
        minimap: { enabled: true },
        suggestOnTriggerCharacters: true,
        acceptSuggestionOnEnter: "on",
        tabCompletion: "on",
        wordWrap: "on",
        folding: true,
        showFoldingControls: "always",
      },
    );

    // Add advanced editor features
    AppState.editor.onDidChangeModelContent(() => {
      updateStatusBar();
      if (AppState.currentFile) {
        // Auto-save functionality
        setTimeout(() => {
          saveCurrentFile();
        }, 2000);
      }
    });

    logToVisualizer("✅ تم تهيئة محرر الكود المتطور");
  });
}

function initializeFileTree() {
  // Initialize project file structure
  const sampleProjects = {
    frontend: {
      "index.html": `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>مشروعي الأول - MVP AI Bot</title>
    <link rel="stylesheet" href="../styles/modern.css">
</head>
<body>
    <header class="main-header">
        <h1>مرحباً بك في عالم البرمجة!</h1>
        <p>تم إنشاء هذا المشروع بمساعدة MVP AI Bot</p>
    </header>

    <main class="content-container">
        <section class="hero-section">
            <h2>مشروع تطبيق ويب متطور</h2>
            <p>هذا مثال على مشروع ويب حديث يستخدم أحدث التقنيات</p>
            <button onclick="showMessage()" class="cta-button">اضغط هنا للترحيب</button>
        </section>

        <section class="features-grid">
            <div class="feature-card">
                <h3>🚀 سرعة التطوير</h3>
                <p>طور مشاريعك بسرعة مع أدوات متقدمة</p>
            </div>
            <div class="feature-card">
                <h3>🤖 ذكاء اصطناعي</h3>
                <p>مساعد ذكي يفهم احتياجاتك</p>
            </div>
            <div class="feature-card">
                <h3>🎨 تصميم عصري</h3>
                <p>واجهات جميلة وسهلة الاستخدام</p>
            </div>
        </section>
    </main>

    <footer class="main-footer">
        <p>© 2024 MVP AI Bot - صنع بحب وذكاء اصطناعي</p>
    </footer>

    <script src="../scripts/interactive.js"></script>
</body>
</html>`,

      "about.html": `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>عن المشروع - MVP AI Bot</title>
    <link rel="stylesheet" href="../styles/modern.css">
</head>
<body>
    <header class="main-header">
        <h1>عن MVP AI Bot</h1>
        <nav>
            <a href="index.html">الرئيسية</a>
            <a href="about.html" class="active">عن المشروع</a>
        </nav>
    </header>

    <main class="content-container">
        <section class="about-section">
            <h2>نظام ذكاء اصطناعي متطور للتطوير</h2>
            <p>MVP AI Bot هو نظام متقدم يجمع بين قوة الذكاء الاصطناعي وسهولة الاستخدام لتوفير تجربة تطوير استثنائية.</p>

            <div class="tech-stack">
                <h3>التقنيات المستخدمة:</h3>
                <ul>
                    <li>HTML5 & CSS3 المتطور</li>
                    <li>JavaScript ES6+ مع ميزات حديثة</li>
                    <li>نظام AI متطور بـ 10 مراحل معالجة</li>
                    <li>واجهة مستخدم متجاوبة وعصرية</li>
                    <li>نظام شخصيات ذكية متعددة</li>
                </ul>
            </div>
        </section>
    </main>
</body>
</html>`,
    },

    styles: {
      "modern.css": `/* Modern CSS Framework for MVP AI Bot Projects */
/* إطار عمل CSS عصري لمشاريع MVP AI Bot */

:root {
  /* Color Palette - باليت الألوان */
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --accent-color: #64ffda;
  --success-color: #4caf50;
  --warning-color: #ff9800;
  --error-color: #f44336;

  /* Background Colors */
  --bg-primary: #0f0f23;
  --bg-secondary: #1a1a2e;
  --bg-surface: #1e1e3f;

  /* Text Colors */
  --text-primary: #e6e6ff;
  --text-secondary: #b8b8d1;
  --text-muted: #8888aa;

  /* Spacing */
  --space-xs: 0.5rem;
  --space-sm: 1rem;
  --space-md: 1.5rem;
  --space-lg: 2rem;
  --space-xl: 3rem;

  /* Borders & Radius */
  --border-radius: 8px;
  --border-radius-lg: 12px;

  /* Shadows */
  --shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.1);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.15);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.2);

  /* Transitions */
  --transition: 0.3s ease;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);
  color: var(--text-primary);
  line-height: 1.6;
  min-height: 100vh;
}

/* Typography - الطباعة */
h1, h2, h3, h4, h5, h6 {
  font-weight: 600;
  margin-bottom: var(--space-sm);
  color: var(--text-primary);
}

h1 { font-size: 2.5rem; }
h2 { font-size: 2rem; }
h3 { font-size: 1.5rem; }

p {
  margin-bottom: var(--space-sm);
  color: var(--text-secondary);
}

/* Header Styles */
.main-header {
  background: var(--bg-surface);
  padding: var(--space-lg);
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: var(--shadow-md);
}

.main-header h1 {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: var(--space-xs);
}

/* Navigation */
nav {
  margin-top: var(--space-md);
}

nav a {
  color: var(--text-secondary);
  text-decoration: none;
  margin: 0 var(--space-sm);
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--border-radius);
  transition: var(--transition);
}

nav a:hover,
nav a.active {
  background: var(--primary-color);
  color: white;
  transform: translateY(-2px);
}

/* Main Content */
.content-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-lg);
}

/* Hero Section */
.hero-section {
  text-align: center;
  padding: var(--space-xl) 0;
  margin-bottom: var(--space-xl);
}

.hero-section h2 {
  font-size: 2.5rem;
  margin-bottom: var(--space-md);
  background: linear-gradient(45deg, var(--accent-color), var(--primary-color));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Buttons */
.cta-button {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  color: white;
  border: none;
  padding: var(--space-sm) var(--space-lg);
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: var(--border-radius-lg);
  cursor: pointer;
  transition: var(--transition);
  box-shadow: var(--shadow-md);
}

.cta-button:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

/* Features Grid */
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-lg);
  margin: var(--space-xl) 0;
}

.feature-card {
  background: var(--bg-surface);
  padding: var(--space-lg);
  border-radius: var(--border-radius-lg);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: var(--transition);
  box-shadow: var(--shadow-sm);
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
  border-color: var(--accent-color);
}

.feature-card h3 {
  color: var(--accent-color);
  margin-bottom: var(--space-sm);
}

/* About Section */
.about-section {
  background: var(--bg-surface);
  padding: var(--space-xl);
  border-radius: var(--border-radius-lg);
  margin: var(--space-lg) 0;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.tech-stack {
  margin-top: var(--space-lg);
}

.tech-stack ul {
  list-style: none;
  margin-top: var(--space-sm);
}

.tech-stack li {
  padding: var(--space-xs) 0;
  color: var(--text-secondary);
  position: relative;
  padding-left: var(--space-md);
}

.tech-stack li::before {
  content: "✅";
  position: absolute;
  left: 0;
}

/* Footer */
.main-footer {
  background: var(--bg-surface);
  text-align: center;
  padding: var(--space-lg);
  margin-top: var(--space-xl);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--text-muted);
}

/* Responsive Design */
@media (max-width: 768px) {
  .content-container {
    padding: var(--space-sm);
  }

  .hero-section h2 {
    font-size: 2rem;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  h1 { font-size: 2rem; }
  h2 { font-size: 1.5rem; }
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.feature-card,
.hero-section,
.about-section {
  animation: fadeInUp 0.6s ease forwards;
}

/* Utility Classes */
.text-center { text-align: center; }
.text-gradient {
  background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}`,
    },

    scripts: {
      "interactive.js": `// Interactive JavaScript for MVP AI Bot Projects
// ملف جافاسكربت تفاعلي لمشاريع MVP AI Bot

// Modern JavaScript with ES6+ features
class MVPBotInteractive {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.displayWelcome();
    }

    init() {
        console.log('🚀 MVP AI Bot Interactive System Initialized');
        this.animations = new AnimationController();
        this.userInteractions = [];
    }

    setupEventListeners() {
        // Button interactions
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('cta-button')) {
                this.handleCTAClick(e.target);
            }
        });

        // Smooth scrolling for navigation
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', (e) => {
                this.smoothScroll(e);
            });
        });

        // Interactive cards
        document.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.animateCard(card, 'enter');
            });

            card.addEventListener('mouseleave', () => {
                this.animateCard(card, 'leave');
            });
        });
    }

    handleCTAClick(button) {
        // Show welcome message with animation
        this.showMessage();

        // Record user interaction
        this.userInteractions.push({
            type: 'button_click',
            element: 'cta-button',
            timestamp: new Date()
        });

        // Button animation
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
    }

    showMessage() {
        // Create dynamic message popup
        const messages = [
            '🎉 أهلاً وسهلاً بك في عالم MVP AI Bot!',
            '🚀 أنت الآن تستخدم نظام ذكاء اصطناعي متطور!',
            '✨ جرب الدردشة مع مساعداتنا الأذكياء: Alpha, Luna, و Joker!',
            '💡 يمكنك إنشاء مشاريع مذهلة بسهولة تامة!',
            '🎯 نحن هنا لنساعدك في تحقيق أحلامك البرمجية!'
        ];

        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        this.createNotification(randomMessage);
    }

    createNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification-popup';
        notification.innerHTML = \`
            <div class="notification-content">
                <span class="notification-text">\${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        \`;

        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white',
            padding: '1rem 1.5rem',
            borderRadius: '12px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
            zIndex: '1000',
            maxWidth: '350px',
            animation: 'slideInRight 0.5s ease'
        });

        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            this.removeNotification(notification);
        }, 5000);

        // Close button functionality
        notification.querySelector('.notification-close').addEventListener('click', () => {
            this.removeNotification(notification);
        });
    }

    removeNotification(notification) {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    smoothScroll(e) {
        const href = e.target.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    }

    animateCard(card, action) {
        if (action === 'enter') {
            card.style.transform = 'translateY(-10px) scale(1.02)';
            card.style.boxShadow = '0 15px 35px rgba(100, 255, 218, 0.3)';
        } else {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
        }
    }

    displayWelcome() {
        console.log(\`
🤖 مرح��اً بك في MVP AI Bot!
🚀 نظام ذكاء اصطناعي متطور للتطوير
✨ مزايا رائعة:
   • 3 شخصيات ذكية: Alpha, Luna, Joker
   • تحليل مشاعر وسياق متقدم
   • نظام تعلم وذاكرة ذكي
   • واجهة عصرية ومتجاوبة
   • دعم اللغة العربية والإنجليزية

💡 ابدأ رحلتك في عالم البرمجة الآن!
        \`);
    }
}

// Animation Controller Class
class AnimationController {
    constructor() {
        this.setupAnimations();
    }

    setupAnimations() {
        // Add CSS animations dynamically
        const style = document.createElement('style');
        style.textContent = \`
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100%);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }

            @keyframes slideOutRight {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(100%);
                }
            }
        \`;
        document.head.appendChild(style);
    }
}

// Global functions for backward compatibility
function showMessage() {
    if (window.mvpBot) {
        window.mvpBot.showMessage();
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.mvpBot = new MVPBotInteractive();
    window.mvpBot.startTime = Date.now();
});`,
    },
  };

  // Populate file tree
  populateFileTree(sampleProjects);

  logToVisualizer("📁 تم تهيئة هيكل المشروع");
}

function populateFileTree(projects) {
  const fileTreeContent = document.getElementById("file-tree-content");

  Object.keys(projects).forEach((folderName) => {
    const folder = createFolderElement(folderName, projects[folderName]);
    fileTreeContent.appendChild(folder);
  });
}

function createFolderElement(folderName, files) {
  const folderDiv = document.createElement("div");
  folderDiv.className = "folder";

  const folderHeader = document.createElement("div");
  folderHeader.className = "folder-header";
  folderHeader.innerHTML = `
    <i class="fas fa-chevron-down"></i>
    <i class="fas fa-folder-open"></i>
    <span>${folderName}</span>
  `;

  const folderFiles = document.createElement("div");
  folderFiles.className = "folder-files";

  Object.keys(files).forEach((fileName) => {
    const fileItem = createFileElement(fileName, folderName, files[fileName]);
    folderFiles.appendChild(fileItem);
  });

  folderHeader.addEventListener("click", () => {
    folderDiv.classList.toggle("collapsed");
  });

  folderDiv.appendChild(folderHeader);
  folderDiv.appendChild(folderFiles);

  return folderDiv;
}

function createFileElement(fileName, folderName, content) {
  const fileDiv = document.createElement("div");
  fileDiv.className = "file-item";
  fileDiv.innerHTML = `
    <i class="file-icon ${getFileIcon(fileName)}"></i>
    <span>${fileName}</span>
  `;

  fileDiv.addEventListener("click", () => {
    openFile(fileName, folderName, content);
  });

  return fileDiv;
}

function getFileIcon(fileName) {
  const extension = fileName.split(".").pop().toLowerCase();
  const iconMap = {
    html: "fab fa-html5",
    css: "fab fa-css3-alt",
    js: "fab fa-js-square",
    json: "fas fa-brackets-curly",
    md: "fab fa-markdown",
    txt: "fas fa-file-text",
  };

  return iconMap[extension] || "fas fa-file";
}

function openFile(fileName, folderName, content) {
  const filePath = `${folderName}/${fileName}`;

  // Update current file
  AppState.currentFile = filePath;

  // Add to open tabs if not already open
  if (!AppState.openTabs.find((tab) => tab.path === filePath)) {
    AppState.openTabs.push({
      name: fileName,
      path: filePath,
      content: content,
      modified: false,
    });
    updateTabsDisplay();
  }

  // Set editor content
  if (AppState.editor) {
    AppState.editor.setValue(content);
    AppState.editor.setScrollPosition({ scrollLeft: 0, scrollTop: 0 });
  }

  // Update active file styling
  document.querySelectorAll(".file-item").forEach((item) => {
    item.classList.remove("active");
  });
  event.currentTarget.classList.add("active");

  // Update status bar
  updateStatusBar();

  logToVisualizer(`📄 تم فتح الملف: ${filePath}`);
}

function updateTabsDisplay() {
  const tabsContainer = document.getElementById("editor-tabs");
  tabsContainer.innerHTML = "";

  AppState.openTabs.forEach((tab, index) => {
    const tabElement = document.createElement("div");
    tabElement.className = `tab ${tab.path === AppState.currentFile ? "active" : ""}`;
    tabElement.innerHTML = `
      <span>${tab.name}</span>
      <span class="tab-close" onclick="closeTab('${tab.path}')">&times;</span>
    `;

    tabElement.addEventListener("click", (e) => {
      if (!e.target.classList.contains("tab-close")) {
        switchToTab(tab.path);
      }
    });

    tabsContainer.appendChild(tabElement);
  });
}

function closeTab(filePath) {
  const tabIndex = AppState.openTabs.findIndex((tab) => tab.path === filePath);
  if (tabIndex !== -1) {
    AppState.openTabs.splice(tabIndex, 1);

    // If this was the current file, switch to another tab or clear editor
    if (AppState.currentFile === filePath) {
      if (AppState.openTabs.length > 0) {
        const newCurrentTab = AppState.openTabs[Math.max(0, tabIndex - 1)];
        switchToTab(newCurrentTab.path);
      } else {
        AppState.currentFile = null;
        if (AppState.editor) {
          AppState.editor.setValue(
            "// اختر ملفاً من القائمة الجانبية أو أنشئ ملفاً جديداً",
          );
        }
      }
    }

    updateTabsDisplay();
    updateStatusBar();
  }
}

function switchToTab(filePath) {
  const tab = AppState.openTabs.find((tab) => tab.path === filePath);
  if (tab) {
    AppState.currentFile = filePath;
    if (AppState.editor) {
      AppState.editor.setValue(tab.content);
    }
    updateTabsDisplay();
    updateStatusBar();
  }
}

function setupEventListeners() {
  // Input handling
  const input = document.getElementById("input");
  if (input) {
    input.addEventListener("keypress", handleKeyPress);
  }

  // Window resize handling
  window.addEventListener("resize", () => {
    if (AppState.editor) {
      AppState.editor.layout();
    }
  });

  logToVisualizer("👂 تم إعداد مستمعات الأحداث");
}

function updateStatusBar() {
  const currentFileElement = document.getElementById("current-file");
  const lastUpdateElement = document.getElementById("last-update");

  if (currentFileElement) {
    currentFileElement.textContent =
      AppState.currentFile || "لم يتم اختيار ملف";
  }

  if (lastUpdateElement) {
    lastUpdateElement.textContent = new Date().toLocaleTimeString("ar-SA");
  }
}

function displayWelcomeMessage() {
  const welcomeMessage = {
    text: "مرحباً بك في MVP AI Bot! 🤖 أنا مساعدك الذكي المتطور. يمكنني مساعدتك في البرمجة والتطوير بثلاث شخصيات مختلفة: Alpha للمهنية، Luna للرومانسية، و Joker للمرح. ماذا تريد أن نعمل اليوم؟",
    metadata: {
      isWelcome: true,
      timestamp: Date.now(),
    },
  };

  displayBotMessage(welcomeMessage);
  logToVisualizer("👋 تم عرض رسالة الترحيب");
}

// === Chat and UI Functions ===

async function send() {
  const input = document.getElementById("input");
  const character = document.getElementById("character").value;
  const message = input.value.trim();

  if (!message) return;

  // Display user message
  displayUserMessage(message);
  input.value = "";

  // Show loading indicator
  showLoadingIndicator();

  try {
    // Send to AI system
    const response = await window.electronAPI.sendMessage({
      text: message,
      character: character,
      timestamp: Date.now(),
    });

    // Display AI response
    hideLoadingIndicator();
    displayBotMessage(response);

    // Update metrics
    updateAIMetrics(response);
  } catch (error) {
    hideLoadingIndicator();
    displayErrorMessage("حدث خطأ في النظام. يرجى المحاولة مرة أخرى.");
    logToVisualizer(`❌ خطأ في الإرسال: ${error.message}`);
  }
}

function handleKeyPress(event) {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    send();
  }
}

function displayUserMessage(message) {
  const chatContainer = document.getElementById("chat-container");
  const messageDiv = document.createElement("div");
  messageDiv.className = "message user";
  messageDiv.textContent = message;

  chatContainer.appendChild(messageDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function displayBotMessage(response) {
  const chatContainer = document.getElementById("chat-container");
  const messageDiv = document.createElement("div");
  messageDiv.className = "message bot";

  // Handle both string and object responses
  const messageText = typeof response === "string" ? response : response.text;
  messageDiv.textContent = messageText;

  // Add metadata if available
  if (response.metadata) {
    const metadataDiv = document.createElement("div");
    metadataDiv.className = "message-metadata";
    metadataDiv.innerHTML = `
      <small>
        الثقة: ${(response.metadata.confidence * 100).toFixed(0)}% |
        المصدر: ${response.metadata.source || "internal"} |
        الوقت: ${response.metadata.processingTime || 0}ms
      </small>
    `;
    messageDiv.appendChild(metadataDiv);
  }

  chatContainer.appendChild(messageDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function displayErrorMessage(message) {
  const chatContainer = document.getElementById("chat-container");
  const messageDiv = document.createElement("div");
  messageDiv.className = "message bot error";
  messageDiv.innerHTML = `
    <i class="fas fa-exclamation-triangle"></i>
    <span>${message}</span>
  `;

  chatContainer.appendChild(messageDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function showLoadingIndicator() {
  const chatContainer = document.getElementById("chat-container");
  const loadingDiv = document.createElement("div");
  loadingDiv.className = "message bot loading";
  loadingDiv.id = "loading-indicator";
  loadingDiv.innerHTML = `
    <span class="loading"></span>
    <span>جاري التفكير...</span>
  `;

  chatContainer.appendChild(loadingDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function hideLoadingIndicator() {
  const loadingIndicator = document.getElementById("loading-indicator");
  if (loadingIndicator) {
    loadingIndicator.remove();
  }
}

function updateAIMetrics(response) {
  if (response.metadata) {
    AppState.aiMetrics.avgResponseTime =
      (AppState.aiMetrics.avgResponseTime + response.metadata.processingTime) /
      2;

    if (response.metadata.confidence) {
      AppState.aiMetrics.userSatisfaction =
        (AppState.aiMetrics.userSatisfaction + response.metadata.confidence) /
        2;
    }
  }
}

// === UI Control Functions ===

function toggleSidebar() {
  const sidebar = document.getElementById("file-tree");
  sidebar.classList.toggle("collapsed");

  // Update editor layout
  setTimeout(() => {
    if (AppState.editor) {
      AppState.editor.layout();
    }
  }, 300);
}

function toggleChat() {
  const chatSection = document.getElementById("chat-section");
  chatSection.classList.toggle("collapsed");
  AppState.chatVisible = !chatSection.classList.contains("collapsed");

  // Update editor layout
  setTimeout(() => {
    if (AppState.editor) {
      AppState.editor.layout();
    }
  }, 300);
}

function toggleVisualizer() {
  const visualizerLog = document.getElementById("visualizer-log");
  if (visualizerLog.style.display === "none") {
    visualizerLog.style.display = "block";
    AppState.visualizerVisible = true;
  } else {
    visualizerLog.style.display = "none";
    AppState.visualizerVisible = false;
  }
}

function runCode() {
  if (!AppState.editor) {
    alert("محرر الكود غير جاهز بعد!");
    return;
  }

  const code = AppState.editor.getValue();
  const iframe = document.getElementById("iframe-preview");

  try {
    // Create HTML document with the code
    const htmlContent = generatePreviewHTML(code);
    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);

    iframe.src = url;

    logToVisualizer("▶️ تم تشغيل الكود بنجاح");
    showNotification("تم تشغيل الكود بنجاح! 🎉", "success");
  } catch (error) {
    logToVisualizer(`❌ خطأ في تشغيل الكود: ${error.message}`);
    showNotification("حدث خطأ في تشغيل الكود: " + error.message, "error");
  }
}

function generatePreviewHTML(code) {
  // Determine file type and generate appropriate preview
  const currentFile = AppState.currentFile;

  if (currentFile && currentFile.endsWith(".html")) {
    return code;
  } else if (currentFile && currentFile.endsWith(".css")) {
    return `
<!DOCTYPE html>
<html>
<head>
  <style>${code}</style>
</head>
<body>
  <h1>معاينة CSS</h1>
  <p>هذا مثال على تطبيق أنماط CSS المكتوبة.</p>
  <div class="example">محتوى تجريبي</div>
</body>
</html>`;
  } else if (currentFile && currentFile.endsWith(".js")) {
    return `
<!DOCTYPE html>
<html>
<head>
  <title>معاينة JavaScript</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; }
    .console { background: #f5f5f5; padding: 10px; margin: 10px 0; border-radius: 5px; }
  </style>
</head>
<body>
  <h1>معاينة JavaScript</h1>
  <div id="output" class="console"></div>
  <script>
    // Override console.log to display in page
    const originalLog = console.log;
    console.log = function(...args) {
      document.getElementById('output').innerHTML += args.join(' ') + '<br>';
      originalLog.apply(console, args);
    };

    try {
      ${code}
    } catch (error) {
      document.getElementById('output').innerHTML += 'خطأ: ' + error.message;
    }
  </script>
</body>
</html>`;
  } else {
    return `
<!DOCTYPE html>
<html>
<head>
  <title>معاينة الكود</title>
  <style>
    body { font-family: 'Courier New', monospace; padding: 20px; background: #f8f8f8; }
    pre { background: white; padding: 15px; border-radius: 5px; overflow: auto; }
  </style>
</head>
<body>
  <h2>معاينة الكود</h2>
  <pre>${escapeHtml(code)}</pre>
</body>
</html>`;
  }
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function saveProject() {
  if (!AppState.currentFile) {
    showNotification("يرجى اختيار ملف للحفظ", "warning");
    return;
  }

  const content = AppState.editor ? AppState.editor.getValue() : "";

  // Update tab content
  const tab = AppState.openTabs.find(
    (tab) => tab.path === AppState.currentFile,
  );
  if (tab) {
    tab.content = content;
    tab.modified = false;
  }

  AppState.lastSaveTime = new Date();
  updateStatusBar();

  showNotification("تم حفظ الملف بنجاح! 💾", "success");
  logToVisualizer(`💾 تم حفظ الملف: ${AppState.currentFile}`);
}

function saveCurrentFile() {
  // Auto-save functionality
  if (AppState.currentFile && AppState.editor) {
    const content = AppState.editor.getValue();
    const tab = AppState.openTabs.find(
      (tab) => tab.path === AppState.currentFile,
    );
    if (tab) {
      tab.content = content;
      tab.modified = true; // Mark as modified
    }
  }
}

function newProject() {
  const fileName = prompt("اسم الملف الجديد (مثال: myfile.html):");
  if (!fileName) return;

  const template = getFileTemplate(fileName);

  // Add to open tabs
  AppState.openTabs.push({
    name: fileName,
    path: `new/${fileName}`,
    content: template,
    modified: true,
  });

  AppState.currentFile = `new/${fileName}`;

  if (AppState.editor) {
    AppState.editor.setValue(template);
  }

  updateTabsDisplay();
  updateStatusBar();

  showNotification(`تم إنشاء ملف جديد: ${fileName} 📄`, "success");
  logToVisualizer(`📄 تم إنشاء ملف جديد: ${fileName}`);
}

function getFileTemplate(fileName) {
  const extension = fileName.split(".").pop().toLowerCase();

  const templates = {
    html: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>مشروع جديد</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>مرحباً بك في مشروعك الجديد!</h1>
        <p>تم إنشاء هذا الملف بواسطة MVP AI Bot</p>
        <button onclick="alert('مرحباً من MVP AI Bot!')">اضغط هنا</button>
    </div>
</body>
</html>`,

    css: `/* ملف CSS جديد - MVP AI Bot */
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --text-color: #333;
    --bg-color: #fff;
}

body {
    font-family: 'Inter', Arial, sans-serif;
    line-height: 1.6;
    color: var(--text-color);
    background: var(--bg-color);
    margin: 0;
    padding: 0;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}

/* إضافة المزيد من الأنماط هنا */`,

    js: `// ملف JavaScript جديد - MVP AI Bot
console.log('مرحباً من MVP AI Bot! 🤖');

// فئة رئيسية للمشروع
class MVPProject {
    constructor(name) {
        this.name = name;
        this.createdAt = new Date();
        this.init();
    }

    init() {
        console.log(\`تم تهيئة مشروع: \${this.name}\`);
        this.setupEventListeners();
    }

    setupEventListeners() {
        document.addEventListener('DOMContentLoaded', () => {
            this.onDOMReady();
        });
    }

    onDOMReady() {
        console.log('DOM جاهز! يمكنك البدء بالبرمجة.');
    }
}

// إنشاء مثيل من المشروع
const myProject = new MVPProject('مشروعي الجديد');

// دالة ترحيب
function welcomeUser() {
    alert('مرحباً بك في عالم البرمجة مع MVP AI Bot!');
}

// إضافة المزيد من الكود هنا...`,
  };

  return (
    templates[extension] ||
    `// ملف ${extension} جديد\n// تم إنشاؤه بواسطة MVP AI Bot\n\n`
  );
}

function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.style.background =
    type === "success"
      ? "#4caf50"
      : type === "error"
        ? "#f44336"
        : type === "warning"
          ? "#ff9800"
          : "#2196f3";
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

function logToVisualizer(message) {
  const visualizerLog = document.getElementById("visualizer-log");
  if (!visualizerLog) return;

  const logEntry = document.createElement("div");
  logEntry.className = "log-entry";
  logEntry.innerHTML = `
    <span class="log-time">[${new Date().toLocaleTimeString("ar-SA")}]</span>
    <span class="log-message">${message}</span>
  `;

  visualizerLog.appendChild(logEntry);
  visualizerLog.scrollTop = visualizerLog.scrollHeight;

  // Keep only last 100 entries
  const entries = visualizerLog.querySelectorAll(".log-entry");
  if (entries.length > 100) {
    entries[0].remove();
  }
}

// Initialize system on page load
logToVisualizer("🔄 جاري تحميل نظام MVP AI Bot المتطور...");
