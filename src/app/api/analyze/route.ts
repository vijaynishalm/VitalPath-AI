import { NextRequest, NextResponse } from 'next/server';

import {
analyzeHealthReport,
} from '@/lib/gemini';

import {
extractMedicalReport,
} from '@/lib/report-extractor';
import {
  calculateVitalScore
} from '@/lib/vital-score';

export async function POST(
req: NextRequest
) {
try {


const body =
  await req.json();

if (body.reportText) {

  const analysis =
  await analyzeHealthReport(
    body.reportText
  );

const vitalScore =
  calculateVitalScore(
    analysis.metrics
  );

return NextResponse.json({
  ...analysis,
  vitalScore,
});
}

if (
  body.fileData &&
  body.mimeType
) {

  const analysis =
  await extractMedicalReport(
    body.fileData,
    body.mimeType
  );
  console.log(
  JSON.stringify(
    analysis,
    null,
    2
  )
);
const vitalScore =
  calculateVitalScore(
    analysis.metrics
  );

return NextResponse.json({
  ...analysis,
  vitalScore,
});
}

return NextResponse.json(
  {
    error:
      'No report supplied',
  },
  {
    status: 400,
  }
);


} catch (error) {


console.error(
  'Analyze error:',
  error
);

return NextResponse.json(
  {
    error:
      'Analysis failed',
  },
  {
    status: 500,
  }
);


}
}
