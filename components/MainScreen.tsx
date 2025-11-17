
import React, { useState, useMemo } from 'react';
import { Topic } from '../types';
import { TEXTS } from '../constants/texts';

interface MainScreenProps {
    onSubmit: (summary: string, topic: Topic) => void;
    isLoading: boolean;
}

const MainScreen: React.FC<MainScreenProps> = ({ onSubmit, isLoading }) => {
    const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
    const [selectedSentences, setSelectedSentences] = useState<Record<number, number>>({});
    const [summary, setSummary] = useState('');
    const [showHint, setShowHint] = useState(false);
    const [step, setStep] = useState<'selecting' | 'writing'>('selecting');
    const [answersChecked, setAnswersChecked] = useState(false);

    const paragraphs = useMemo(() => {
        if (!selectedTopic) return [];
        return selectedTopic.text.split('\n\n').map(p => p.trim());
    }, [selectedTopic]);

    const handleBackToTopicSelection = () => {
        setSelectedTopic(null);
        setSelectedSentences({});
        setSummary('');
        setStep('selecting');
        setAnswersChecked(false);
    };

    const handleTopicSelect = (topic: Topic) => {
        setSelectedTopic(topic);
        setSelectedSentences({});
        setSummary('');
        setStep('selecting');
        setAnswersChecked(false);
    };

    const handleSentenceSelect = (pIndex: number, sIndex: number) => {
        if (answersChecked) return;
        setSelectedSentences(prev => ({ ...prev, [pIndex]: sIndex }));
    };

    const handleCheckAnswers = () => {
        setAnswersChecked(true);
    };
    
    const handleProceedToWriting = () => {
        setStep('writing');
    };

    const getSentenceClassName = (pIndex: number, sIndex: number) => {
        const isSelected = selectedSentences[pIndex] === sIndex;
        
        if (answersChecked) {
            const isCorrectAnswer = sIndex === selectedTopic!.mainSentences[pIndex];
            if (isCorrectAnswer) {
                return 'bg-green-200 font-bold rounded';
            }
            if (isSelected) {
                return 'bg-yellow-200 opacity-70 rounded';
            }
            return '';
        }
        
        return `cursor-pointer transition-colors duration-200 rounded ${isSelected ? 'bg-yellow-200 font-bold' : 'hover:bg-yellow-100'}`;
    };

    const allSentencesSelected = useMemo(() => {
        return paragraphs.length > 0 && Object.keys(selectedSentences).length === paragraphs.length;
    }, [selectedSentences, paragraphs.length]);
    
    const isSubmitDisabled = summary.length < 100 || summary.length > 200 || isLoading;

    const connectingWords = ['그리고', '그래서', '또한', '하지만', '왜냐하면', '먼저', '다음으로', '마지막으로', '첫째', '둘째', '따라서', '이처럼', '반면에', '예를 들어', '정리하면'];

    if (!selectedTopic) {
        return (
            <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">어떤 글을 요약해 볼까요? 주제를 골라주세요.</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {TEXTS.map(topic => (
                        <button
                            key={topic.id}
                            onClick={() => handleTopicSelect(topic)}
                            className="flex flex-col items-center justify-center p-6 bg-blue-50 rounded-xl shadow-md hover:shadow-lg hover:bg-blue-100 transform hover:-translate-y-1 transition-all duration-300"
                        >
                            <topic.icon className="w-16 h-16 text-blue-500 mb-4" />
                            <span className="text-xl font-semibold text-blue-800">{topic.title}</span>
                        </button>
                    ))}
                </div>
            </div>
        );
    }
    
    return (
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg w-full">
            <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{selectedTopic.title}</h2>
                <button 
                    onClick={handleBackToTopicSelection}
                    className="text-sm bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
                    주제 바꾸기
                </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Side: Reading and Selecting */}
                <div>
                    <div className="bg-amber-50 p-4 rounded-lg mb-4 border border-amber-200">
                        <h3 className="font-bold text-amber-800 text-lg mb-2">💡 요약하기 전략!</h3>
                        <ol className="list-decimal list-inside text-amber-700 space-y-1">
                            <li>각 문단의 중심 문장을 찾아 눌러보세요. {answersChecked && '✅'}</li>
                            <li>{answersChecked ? '확인된 중심 문장들을' : '중심 문장들을'} 이어주는 말로 연결하여 요약해요.</li>
                            <li>중요한 내용을 묶어 하나의 글로 완성해요.</li>
                        </ol>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg h-[450px] overflow-y-auto border">
                        {paragraphs.map((p, pIndex) => {
                            const sentences = p.split(/(?<=[.?!])\s+/).filter(s => s.trim().length > 0);
                            return (
                                <p key={pIndex} className="mb-4 text-gray-800 leading-relaxed">
                                    <span className="inline-block w-8 text-right pr-2 font-bold text-gray-400">{pIndex + 1}.</span>
                                    {sentences.map((s, sIndex) => (
                                        <span
                                            key={sIndex}
                                            onClick={() => handleSentenceSelect(pIndex, sIndex)}
                                            className={`${getSentenceClassName(pIndex, sIndex)} ${sIndex === 0 ? 'pl-4' : ''}`}
                                        >
                                            {s}{' '}
                                        </span>
                                    ))}
                                </p>
                            );
                        })}
                    </div>
                    <div className="mt-4">
                        {step === 'selecting' && !answersChecked && (
                            <button 
                                onClick={handleCheckAnswers}
                                disabled={!allSentencesSelected}
                                className={`w-full py-3 text-lg font-bold text-white rounded-lg shadow-md transition-all ${!allSentencesSelected ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600'}`}>
                                {allSentencesSelected ? '정답 확인하기' : '모든 문단의 중심 문장을 선택해주세요'}
                            </button>
                        )}
                        {step === 'selecting' && answersChecked && (
                            <button 
                                onClick={handleProceedToWriting}
                                className="w-full py-3 text-lg font-bold text-white rounded-lg shadow-md bg-blue-500 hover:bg-blue-600">
                                요약하러 가기
                            </button>
                        )}
                    </div>
                </div>

                {/* Right Side: Writing */}
                <div>
                    {step === 'selecting' ? (
                        <div className="flex items-center justify-center h-full bg-gray-100 rounded-lg p-4">
                            <p className="text-center text-gray-500 font-medium">
                                왼쪽 글을 읽고 각 문단의 중심 문장을 선택한 후, <br />
                                '정답 확인하기' 버튼을 눌러주세요!
                            </p>
                        </div>
                    ) : (
                        <div>
                            <textarea
                                value={summary}
                                onChange={(e) => setSummary(e.target.value)}
                                placeholder="이곳에 중심 문장을 연결해서 100자 이상 200자 이하로 요약글을 작성해 보세요."
                                maxLength={200}
                                className="w-full h-64 p-4 border rounded-lg resize-none focus:ring-2 focus:ring-blue-400 focus:outline-none"
                            />
                             <div className="text-right text-sm text-gray-500 mt-2">
                                글자 수: <span className={`font-bold ${summary.length < 100 || summary.length > 200 ? 'text-red-500' : 'text-green-600'}`}>{summary.length}</span> / 200
                            </div>
                            <div className="mt-4 bg-sky-50 p-3 rounded-lg border border-sky-200">
                                <p className="text-sm text-sky-800 mb-2">
                                    💡 이어주는 말을 참고하면 글을 더 자연스럽게 쓸 수 있어요.
                                    <button onClick={() => setShowHint(!showHint)} className="ml-2 font-bold text-sky-600 hover:underline">
                                        [{showHint ? '숨기기' : '힌트 보기'}]
                                    </button>
                                </p>
                                {showHint && (
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {connectingWords.map(word => (
                                            <span key={word} className="bg-sky-100 text-sky-800 text-xs px-2 py-1 rounded-md">{word}</span>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={() => onSubmit(summary, selectedTopic)}
                                disabled={isSubmitDisabled}
                                className={`w-full mt-4 py-3 text-lg font-bold text-white rounded-lg shadow-md transition-all ${isSubmitDisabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600 transform hover:-translate-y-1'}`}
                            >
                            {isLoading ? 'AI가 평가 중...' : '요약문 제출하기'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MainScreen;