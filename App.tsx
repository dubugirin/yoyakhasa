
import React, { useState, useCallback } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import MainScreen from './components/MainScreen';
import ResultScreen from './components/ResultScreen';
import { Topic } from './types';
import { TEXTS } from './constants/texts';
import { getFeedback } from './services/geminiService';

type Screen = 'welcome' | 'main' | 'result';

const App: React.FC = () => {
    const [screen, setScreen] = useState<Screen>('welcome');
    const [userSummary, setUserSummary] = useState('');
    const [aiFeedback, setAiFeedback] = useState('');
    const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleStart = () => {
        setScreen('main');
    };

    const handleReset = () => {
        setUserSummary('');
        setAiFeedback('');
        setSelectedTopic(null);
        setScreen('main');
    };

    const handleSubmit = useCallback(async (summary: string, topic: Topic) => {
        setIsLoading(true);
        setUserSummary(summary);
        setSelectedTopic(topic);
        try {
            const feedback = await getFeedback(topic.text, summary);
            setAiFeedback(feedback);
        } catch (error) {
            console.error(error);
            setAiFeedback('피드백을 생성하는 데 문제가 발생했어요. 잠시 후 다시 시도해 주세요.');
        } finally {
            setIsLoading(false);
            setScreen('result');
        }
    }, []);

    const renderScreen = () => {
        switch (screen) {
            case 'welcome':
                return <WelcomeScreen onStart={handleStart} />;
            case 'main':
                return <MainScreen onSubmit={handleSubmit} isLoading={isLoading} />;
            case 'result':
                if (!selectedTopic) return <MainScreen onSubmit={handleSubmit} isLoading={isLoading} />;
                return (
                    <ResultScreen
                        userSummary={userSummary}
                        aiFeedback={aiFeedback}
                        topicTitle={selectedTopic.title}
                        originalText={selectedTopic.text}
                        onReset={handleReset}
                    />
                );
            default:
                return <WelcomeScreen onStart={handleStart} />;
        }
    };

    return (
        <div className="bg-gradient-to-br from-blue-100 to-green-100 min-h-screen w-full flex items-center justify-center p-4">
            <div className="w-full max-w-4xl mx-auto">
                {renderScreen()}
            </div>
        </div>
    );
};

export default App;
