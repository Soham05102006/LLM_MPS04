import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { pageVariants, staggerContainer } from '../../utils/animations';
import { quizData } from '../../data/mockData';
import QuizMonitor from '../../components/QuizMonitor/QuizMonitor';
import './QuizPanel.css';

const QuizPanel = () => {
    const [activeTab, setActiveTab] = useState('monitor'); // 'create' or 'monitor'

    return (
        <motion.div
            className="quiz-panel-page"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            <div className="quiz-tabs">
                <button
                    className={`tab-btn ${activeTab === 'create' ? 'active' : ''}`}
                    onClick={() => setActiveTab('create')}
                >
                    📝 Create Quiz
                </button>
                <button
                    className={`tab-btn ${activeTab === 'monitor' ? 'active' : ''}`}
                    onClick={() => setActiveTab('monitor')}
                >
                    📊 Live Monitoring
                </button>
            </div>

            {activeTab === 'create' && (
                <motion.div
                    className="create-quiz-section card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h3>Create New Quiz</h3>
                    <form className="quiz-form">
                        <div className="form-group">
                            <label>Quiz Title</label>
                            <input type="text" className="input" placeholder="Enter quiz title..." />
                        </div>

                        <div className="form-group">
                            <label>Subject</label>
                            <select className="input">
                                <option>Mathematics</option>
                                <option>Science</option>
                                <option>English</option>
                                <option>History</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Time Limit (minutes)</label>
                            <input type="number" className="input" placeholder="30" />
                        </div>

                        <div className="form-group">
                            <label>Number of Questions</label>
                            <input type="number" className="input" placeholder="10" />
                        </div>

                        <button type="submit" className="btn btn-primary">
                            Create Quiz
                        </button>
                    </form>
                </motion.div>
            )}

            {activeTab === 'monitor' && (
                <motion.div
                    className="monitor-section"
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                >
                    <div className="quiz-header card">
                        <div>
                            <h3>{quizData.title}</h3>
                            <p className="quiz-meta">
                                {quizData.totalQuestions} Questions • {quizData.activeStudents} Students Active
                            </p>
                        </div>
                        <div className="quiz-status">
                            <span className="status-indicator active"></span>
                            <span>Live</span>
                        </div>
                    </div>

                    <div className="questions-grid">
                        {quizData.questions.map((question) => (
                            <QuizMonitor key={question.id} question={question} />
                        ))}
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
};

export default QuizPanel;
