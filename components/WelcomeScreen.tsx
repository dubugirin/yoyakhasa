
import React from 'react';

interface WelcomeScreenProps {
    onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
    return (
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg text-center transform transition-all hover:scale-105 duration-300">
            <h1 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
                안녕하세요! 👋
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-2">
                설명하는 글에서 중요한 내용을 찾아 요약하는 방법을 함께 배워봐요.
            </p>
            <p className="text-md text-gray-500 mb-8">
                글을 읽고 각 문단의 중심 문장을 찾은 다음, 이어주는 말로 자연스럽게 연결해서 멋진 요약문을 만들어 볼까요?
            </p>
            <button
                onClick={onStart}
                className="bg-green-500 text-white font-bold text-xl px-12 py-4 rounded-full shadow-lg hover:bg-green-600 transform hover:-translate-y-1 transition-all duration-300 ease-in-out"
            >
                시작하기!
            </button>
        </div>
    );
};

export default WelcomeScreen;
