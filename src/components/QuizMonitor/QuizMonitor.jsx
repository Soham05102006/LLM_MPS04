import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { progressBarVariants, pulseAnimation } from '../../utils/animations';
import { calculatePercentage } from '../../utils/helpers';
import './QuizMonitor.css';

const QuizMonitor = ({ question }) => {
    const [responses, setResponses] = useState(question.responses);
    const totalResponses = Object.values(responses).reduce((sum, count) => sum + count, 0);

    // Simulate real-time updates
    useEffect(() => {
        const interval = setInterval(() => {
            setResponses(prev => {
                const newResponses = { ...prev };
                const randomOption = Math.floor(Math.random() * 4);
                if (Math.random() > 0.7) { // 30% chance of update
                    newResponses[randomOption] = (newResponses[randomOption] || 0) + 1;
                }
                return newResponses;
            });
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const isWrongMajority = () => {
        const maxResponses = Math.max(...Object.values(responses));
        const maxOption = Object.keys(responses).find(key => responses[key] === maxResponses);
        return parseInt(maxOption) !== question.correctAnswer;
    };

    return (
        <div className="quiz-monitor card">
            <div className="quiz-question">
                <h4>Q{question.id}: {question.question}</h4>
                {isWrongMajority() && (
                    <motion.span
                        className="confusion-badge"
                        animate={pulseAnimation}
                    >
                        ⚠️ Confusion Detected
                    </motion.span>
                )}
            </div>

            <div className="quiz-options">
                {question.options.map((option, index) => {
                    const count = responses[index] || 0;
                    const percentage = calculatePercentage(count, totalResponses);
                    const isCorrect = index === question.correctAnswer;

                    return (
                        <div key={index} className="option-row">
                            <div className="option-label">
                                <span className={`option-letter ${isCorrect ? 'correct' : ''}`}>
                                    {String.fromCharCode(65 + index)}
                                </span>
                                <span className="option-text">{option}</span>
                            </div>

                            <div className="option-stats">
                                <div className="progress-container">
                                    <motion.div
                                        className={`progress-fill ${isCorrect ? 'correct-fill' : ''}`}
                                        custom={percentage}
                                        variants={progressBarVariants}
                                        initial="initial"
                                        animate="animate"
                                    />
                                </div>
                                <span className="percentage-text">{percentage}%</span>
                                <span className="count-text">({count})</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="quiz-summary">
                <p>Total Responses: <strong>{totalResponses}</strong></p>
            </div>
        </div>
    );
};

export default QuizMonitor;
