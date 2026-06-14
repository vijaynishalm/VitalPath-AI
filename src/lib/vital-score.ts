import { MedicalMetrics } from '../types/health';

export interface VitalScoreResult {
overall: number;

metabolic: number;

cardiovascular: number;

category:
| 'Excellent'
| 'Good'
| 'Needs Attention'
| 'High Risk';

explanation: string[];
}

function clamp(
value: number,
min = 0,
max = 100
) {
return Math.max(
min,
Math.min(max, value)
);
}

function scoreHbA1c(
value?: number
) {
if (value === undefined)
return null;

if (value < 5.7)
return 100;

if (value < 6.5)
return 80;

if (value < 8)
return 60;

return 30;
}

function scoreFBS(
value?: number
) {
if (value === undefined)
return null;

if (value < 100)
return 100;

if (value < 126)
return 75;

return 40;
}

function scoreBMI(
value?: number
) {
if (value === undefined)
return null;

if (
value >= 18.5 &&
value <= 24.9
)
return 100;

if (
value >= 25 &&
value < 30
)
return 75;

return 50;
}

function scoreBP(
systolic?: number,
diastolic?: number
) {

if (
systolic === undefined ||
diastolic === undefined
) {
return null;
}

if (
systolic < 120 &&
diastolic < 80
)
return 100;

if (
systolic < 140 &&
diastolic < 90
)
return 75;

return 50;
}

function scoreLDL(
value?: number
) {
if (value === undefined)
return null;

if (value < 100)
return 100;

if (value < 130)
return 80;

if (value < 160)
return 60;

return 30;
}

function scoreHDL(
value?: number
) {
if (value === undefined)
return null;

if (value >= 60)
return 100;

if (value >= 40)
return 75;

return 40;
}

function scoreTriglycerides(
value?: number
) {
if (value === undefined)
return null;

if (value < 150)
return 100;

if (value < 200)
return 70;

return 40;
}
export function calculateVitalScore(
metrics: MedicalMetrics
): VitalScoreResult {

const availableMetrics = [
metrics.hba1c,
metrics.fastingBloodSugar,
metrics.bmi,
metrics.systolicBP,
metrics.diastolicBP,
metrics.ldl,
metrics.hdl,
metrics.triglycerides,
metrics.totalCholesterol,
].filter(
value =>
value !== undefined &&
value !== null
);

if (availableMetrics.length === 0) {
return {
overall: 0,
metabolic: 0,
cardiovascular: 0,
category: 'High Risk',
explanation: [
'No medical metrics detected in the uploaded document.',
],
};
}

const explanations: string[] = [];

const metabolicScores = [
scoreHbA1c(
metrics.hba1c
),
scoreFBS(
metrics.fastingBloodSugar
),
scoreBMI(
metrics.bmi
),
].filter(
x => x !== null
) as number[];

const cardiovascularScores = [
scoreBP(
metrics.systolicBP,
metrics.diastolicBP
),
scoreLDL(
metrics.ldl
),
scoreHDL(
metrics.hdl
),
scoreTriglycerides(
metrics.triglycerides
),
].filter(
x => x !== null
) as number[];

const metabolic =
metabolicScores.length
? Math.round(
metabolicScores.reduce(
(a, b) => a + b,
0
) /
metabolicScores.length
)
: 0;

const cardiovascular =
cardiovascularScores.length
? Math.round(
cardiovascularScores.reduce(
(a, b) => a + b,
0
) /
cardiovascularScores.length
)
: 0;

const overall =
clamp(
Math.round(
(metabolic +
cardiovascular) /
2
)
);

if (
metrics.hba1c &&
metrics.hba1c > 6.5
) {
explanations.push(
'Elevated HbA1c affects metabolic health.'
);
}

if (
metrics.ldl &&
metrics.ldl > 130
) {
explanations.push(
'High LDL cholesterol increases cardiovascular risk.'
);
}

if (
metrics.triglycerides &&
metrics.triglycerides > 150
) {
explanations.push(
'Elevated triglycerides were detected.'
);
}

const category =
overall >= 85
? 'Excellent'
: overall >= 70
? 'Good'
: overall >= 55
? 'Needs Attention'
: 'High Risk';

return {
overall,
metabolic,
cardiovascular,
category,
explanation: explanations,
};
}

