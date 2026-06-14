import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY || ''
);

// Gemini 2.5 Flash is the recommended, highly optimized stable replacement
export const geminiModel = genAI.getGenerativeModel({
  model: 'gemini-2.5-flash',
});

// Since Gemini 2.5 is natively multimodal, you can point your vision tasks 
// to the exact same model instance safely.
export const geminiVisionModel = geminiModel;
export async function analyzeHealthReport(
  reportText: string
) {

  const prompt = `
You are VitalPath AI.

Analyze the medical report.

Extract all clinically relevant information.

Return ONLY VALID JSON.

{
  "metrics": {
    "age": null,
    "sex": null,

    "bmi": null,

    "systolicBP": null,
    "diastolicBP": null,

    "hba1c": null,

    "fastingBloodSugar": null,

    "totalCholesterol": null,

    "ldl": null,

    "hdl": null,

    "triglycerides": null
  },

  "markers": [
  {
    "name": "",
    "value": "",
    "status": "normal",
    "insight": ""
  }
],

  "healthProfile": {
    "metabolicHealth": "",
    "cardiovascularHealth": "",

    "strengths": [],

    "concerns": [],

    "riskFactors": [],

    "summary": ""
  },

  "risks": [],

  "recommendations": [],

  "urgentFlags": []
}

Medical Report:

${reportText}
`;

  const result =
    await geminiModel.generateContent(
      prompt
    );

  const text =
    result.response.text();

  const clean =
    text
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();

  return JSON.parse(clean);
}

export async function validateGoal(goal: string, reportData: object) {
  const prompt = `You are VitalPath AI health goal validator. Based on this health data and goal, return pure JSON only.

Health Data: ${JSON.stringify(reportData)}
User Goal: ${goal}

Return this exact JSON:
{
  "feasibility": 72,
  "riskLevel": "moderate",
  "riskColor": "#FF6600",
  "verdict": "ACHIEVABLE WITH CAUTION",
  "verdictColor": "yellow",
  "timeline": "8-10 weeks",
  "safeTimeline": "12 weeks",
  "issues": ["Issue with this goal 1", "Issue 2"],
  "adjustedGoal": "Modified safer version of the goal",
  "weeklyTarget": "Safe weekly progress amount",
  "successProbability": 78,
  "paths": {
    "aggressive": {"label": "Aggressive", "weeks": 6, "risk": "High", "description": "Fast but risky"},
    "balanced": {"label": "Balanced", "weeks": 10, "risk": "Low", "description": "Recommended approach"},
    "sustainable": {"label": "Sustainable", "weeks": 16, "risk": "Very Low", "description": "Slow steady progress"}
  }
}`;

  try {
    const result = await geminiModel.generateContent(prompt);
    const text = result.response.text();
    const clean = text.replace(/```json\n?|\n?```/g, '').trim();
    return JSON.parse(clean);
  } catch {
    return getMockGoalValidation();
  }
}

export async function getNutritionPlan(healthData: object, goal: string) {
  const prompt = `You are VitalPath AI nutritionist. Create a personalized nutrition plan. Return pure JSON only.

Health Data: ${JSON.stringify(healthData)}
Goal: ${goal}

Return:
{
  "dailyCalories": 2100,
  "macros": {
    "protein": {"grams": 130, "percentage": 25, "color": "#00FF88"},
    "carbs": {"grams": 260, "percentage": 50, "color": "#00FFFF"},
    "fats": {"grams": 65, "percentage": 25, "color": "#FF6600"}
  },
  "water": "3.5 litres",
  "meals": [
    {
      "time": "7:00 AM",
      "name": "Breakfast",
      "items": ["Oats with banana", "2 boiled eggs", "Green tea"],
      "calories": 420,
      "icon": "🌅"
    },
    {
      "time": "1:00 PM", 
      "name": "Lunch",
      "items": ["Brown rice", "Dal", "Mixed vegetables", "Curd"],
      "calories": 650,
      "icon": "☀️"
    },
    {
      "time": "4:00 PM",
      "name": "Snack",
      "items": ["Mixed nuts", "Fruit"],
      "calories": 200,
      "icon": "⚡"
    },
    {
      "time": "8:00 PM",
      "name": "Dinner",
      "items": ["Roti", "Paneer curry", "Salad"],
      "calories": 580,
      "icon": "🌙"
    }
  ],
  "supplements": ["Iron tablets", "Vitamin D3"],
  "foods_to_avoid": ["Processed food", "Sugary drinks"],
  "superfoods": [
    {"name": "Spinach", "benefit": "Iron boost", "emoji": "🥬"},
    {"name": "Almonds", "benefit": "Vitamin E", "emoji": "🌰"}
  ],
  "weeklyGoal": "Lose 0.5kg this week"
}`;

  try {
    const result = await geminiModel.generateContent(prompt);
    const text = result.response.text();
    const clean = text.replace(/```json\n?|\n?```/g, '').trim();
    return JSON.parse(clean);
  } catch {
    return getMockNutrition();
  }
}

export async function chatWithAI(message: string, context: string) {
  const prompt = `You are VitalPath AI, a friendly health assistant with retro 80s personality. You analyze medical reports and give health advice.

User's health context: ${context || 'No report uploaded yet'}

User message: ${message}

Respond helpfully in 2-4 sentences. Be specific, actionable, and occasionally use retro gaming references. Start responses with emojis.`;

  try {
    const result = await geminiModel.generateContent(prompt);
    return result.response.text();
  } catch {
    return '⚡ SYSTEM ERROR: AI core temporarily offline. Please check your GEMINI_API_KEY and try again, player!';
  }
}

// ─── Mock data fallbacks ───────────────────────────────────────

function getMockAnalysis() {
  return {
    vitalScore: 74,
    scoreLabel: "Moderate — Room to Improve",
    scoreColor: "yellow",
    summary: "Your health indicators show moderate status. Several deficiencies detected that need attention.",
    markers: [
      { name: "Haemoglobin", value: "11.2 g/dL", status: "low", percentage: 55, color: "#FF6600", insight: "Below normal. May cause fatigue." },
      { name: "Vitamin D", value: "18 ng/mL", status: "deficient", percentage: 40, color: "#FF0044", insight: "Severely low. Supplement needed." },
      { name: "Blood Sugar", value: "92 mg/dL", status: "normal", percentage: 85, color: "#00FF88", insight: "Within normal fasting range." },
      { name: "Total Cholesterol", value: "182 mg/dL", status: "normal", percentage: 78, color: "#00FF88", insight: "Good cholesterol level." },
      { name: "Thyroid (TSH)", value: "2.8 mIU/L", status: "normal", percentage: 80, color: "#00FF88", insight: "Normal thyroid function." },
      { name: "Vitamin B12", value: "210 pg/mL", status: "borderline", percentage: 60, color: "#FFFF00", insight: "Borderline low. Monitor closely." },
      { name: "Creatinine", value: "0.9 mg/dL", status: "normal", percentage: 88, color: "#00FFFF", insight: "Kidney function is healthy." },
    ],
    risks: ["Iron deficiency anaemia risk", "Vitamin D deficiency affecting bone health"],
    recommendations: ["Add iron-rich foods to diet", "Vitamin D3 supplement 2000 IU/day", "Regular moderate exercise"],
    urgentFlags: ["Vitamin D critically low - consult doctor"],
    nutritionDeficiencies: ["Iron", "Vitamin D", "Vitamin B12"],
    exerciseRestrictions: ["Avoid intense cardio until haemoglobin improves"],
  };
}

function getMockGoalValidation() {
  return {
    feasibility: 78,
    riskLevel: "moderate",
    riskColor: "#FF6600",
    verdict: "ACHIEVABLE WITH CAUTION",
    verdictColor: "#FFFF00",
    timeline: "8-10 weeks",
    safeTimeline: "12 weeks",
    issues: ["Current iron levels may limit intense exercise", "Rapid weight loss could worsen deficiencies"],
    adjustedGoal: "Lose 4-5kg over 10 weeks with nutrition focus",
    weeklyTarget: "0.4-0.5kg per week",
    successProbability: 78,
    paths: {
      aggressive: { label: "Aggressive", weeks: 6, risk: "High", description: "Fast but may worsen anaemia" },
      balanced: { label: "Balanced", weeks: 10, risk: "Low", description: "Recommended — safe and effective" },
      sustainable: { label: "Sustainable", weeks: 16, risk: "Very Low", description: "Slow, long-term lifestyle change" },
    },
  };
}

function getMockNutrition() {
  return {
    dailyCalories: 2100,
    macros: {
      protein: { grams: 130, percentage: 25, color: "#00FF88" },
      carbs: { grams: 260, percentage: 50, color: "#00FFFF" },
      fats: { grams: 65, percentage: 25, color: "#FF6600" },
    },
    water: "3.5 litres",
    meals: [
      { time: "7:00 AM", name: "Breakfast", items: ["Oats with banana", "2 boiled eggs", "Green tea"], calories: 420, icon: "🌅" },
      { time: "1:00 PM", name: "Lunch", items: ["Brown rice", "Dal", "Mixed veg", "Curd"], calories: 650, icon: "☀️" },
      { time: "4:00 PM", name: "Snack", items: ["Mixed nuts", "Apple"], calories: 200, icon: "⚡" },
      { time: "8:00 PM", name: "Dinner", items: ["2 Rotis", "Paneer curry", "Salad"], calories: 580, icon: "🌙" },
    ],
    supplements: ["Iron tablets (after meals)", "Vitamin D3 2000 IU"],
    foods_to_avoid: ["Processed food", "Sugary beverages", "Alcohol"],
    superfoods: [
      { name: "Spinach", benefit: "Iron + Folate boost", emoji: "🥬" },
      { name: "Almonds", benefit: "Vitamin E + Healthy fats", emoji: "🌰" },
      { name: "Eggs", benefit: "Complete protein + B12", emoji: "🥚" },
      { name: "Salmon", benefit: "Vitamin D + Omega-3", emoji: "🐟" },
    ],
    weeklyGoal: "Lose 0.4-0.5kg this week",
  };
}
