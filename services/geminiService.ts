import { GoogleGenAI } from "@google/genai";

// Fix: Initialize GoogleGenAI with process.env.API_KEY directly, as per guidelines.
// The API key is assumed to be available in the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFeedback = async (originalText: string, studentSummary: string): Promise<string> => {
    try {
        // Fix: Separate the persona and instructions into systemInstruction for better model guidance.
        const systemInstruction = `당신은 초등학교 3학년 학생들을 가르치는 친절하고 격려를 잘하는 선생님입니다. 학생이 작성한 요약문을 평가하고 칭찬과 함께 개선할 점을 부드럽게 알려주세요. 다음 규칙을 따라주세요.
1. 학생의 노력을 먼저 칭찬해 주세요. (예: "요약하느라 정말 수고했어요!", "중요한 내용을 잘 찾았네요!")
2. 원본 글의 핵심 내용이 요약문에 잘 포함되었는지 확인해 주세요.
3. 문장들이 자연스럽게 연결되었는지 확인해 주세요.
4. 개선할 점은 한두 가지만 간단하고 긍정적인 표현으로 제안해 주세요. (예: "다음에 요약할 때는 ~하면 더 좋을 거예요!")
5. 모든 답변은 초등학생이 이해하기 쉬운 단어와 문장으로 작성해주세요.
6. 답변은 한국어로 해주세요.`;
        
        const userPrompt = `[원본 글]
${originalText}

[학생이 작성한 요약문]
${studentSummary}

[피드백]
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: userPrompt,
            config: {
                systemInstruction: systemInstruction,
            },
        });

        return response.text.trim();
    } catch (error) {
        console.error("Gemini API 호출 중 오류 발생:", error);
        return "피드백을 생성하는 중에 오류가 발생했어요. 잠시 후 다시 시도해주세요.";
    }
};
