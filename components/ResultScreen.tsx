
import React, { useState } from 'react';

interface ResultScreenProps {
    userSummary: string;
    aiFeedback: string;
    topicTitle: string;
    originalText: string;
    onReset: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ userSummary, aiFeedback, topicTitle, originalText, onReset }) => {
    const [showOriginal, setShowOriginal] = useState(false);
    
    return (
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg w-full max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">AI 선생님의 피드백! 🤖</h2>
            
            <div className="space-y-6">
                {/* User Summary */}
                <div className="bg-gray-50 p-4 rounded-lg border">
                    <h3 className="font-bold text-lg text-gray-700 mb-2">내가 쓴 요약문 ({topicTitle})</h3>
                    <p className="text-gray-800 leading-relaxed">{userSummary}</p>
                </div>
                
                {/* AI Feedback */}
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <h3 className="font-bold text-lg text-green-800 mb-2">칭찬과 조언 💖</h3>
                    <div className="text-green-900 leading-relaxed whitespace-pre-wrap">{aiFeedback}</div>
                </div>
            </div>

            <div className="mt-6 text-center">
                <button
                    onClick={() => setShowOriginal(!showOriginal)}
                    className="text-sm text-gray-600 hover:text-blue-600 underline"
                >
                    {showOriginal ? '원본 글 숨기기' : '원본 글 다시 보기'}
                </button>
            </div>
            
            {showOriginal && (
                <div className="mt-4 bg-gray-50 p-4 rounded-lg border h-48 overflow-y-auto">
                    <h4 className="font-bold text-md text-gray-700 mb-2">원본 글</h4>
                    <p className="text-sm text-gray-800 whitespace-pre-line">{originalText}</p>
                </div>
            )}

            <div className="mt-8 text-center">
                <button
                    onClick={onReset}
                    className="bg-blue-500 text-white font-bold text-lg px-10 py-3 rounded-full shadow-lg hover:bg-blue-600 transform hover:-translate-y-1 transition-all duration-300"
                >
                    다른 글로 또 해보기
                </button>
            </div>
        </div>
    );
};

export default ResultScreen;
