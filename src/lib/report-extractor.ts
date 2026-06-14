import { geminiVisionModel } from './gemini';

export async function extractMedicalReport(
fileData: string,
mimeType: string
) {

const prompt = `
You are VitalPath AI.

Analyze this medical report carefully.

Extract the essential health metrics.

Return ONLY valid JSON.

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

"markers": [],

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
`;

const result =
await geminiVisionModel.generateContent([
prompt,
{
inlineData: {
data: fileData,
mimeType,
},
},
]);

const text =
result.response.text();

const clean =
text
.replace(/`json/g, '')
      .replace(/`/g, '')
.trim();

return JSON.parse(clean);
}
