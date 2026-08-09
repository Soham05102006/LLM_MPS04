import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { pageVariants, staggerContainer, staggerItem } from '../../utils/animations';
import { filterComplaints, simulateAIProcessing, getCategoryColor } from '../../utils/aiFilter';
import complaintsData from '../../data/complaintsData.json';
import { formatDate } from '../../utils/helpers';
import './Complaints.css';

const Complaints = () => {
    const [complaints] = useState(complaintsData.complaints);
    const [filteredComplaints, setFilteredComplaints] = useState([]);
    const [isFiltering, setIsFiltering] = useState(false);
    const [showFiltered, setShowFiltered] = useState(false);
    const [processingIndex, setProcessingIndex] = useState(-1);

    const handleFilterComplaints = async () => {
        setIsFiltering(true);
        setShowFiltered(false);
        setFilteredComplaints([]);

        // Simulate AI processing with animation
        await simulateAIProcessing(1000);

        // Filter complaints
        const filtered = filterComplaints(complaints);

        // Animate each filtered complaint appearing
        for (let i = 0; i < filtered.length; i++) {
            setProcessingIndex(i);
            await new Promise(resolve => setTimeout(resolve, 300));
            setFilteredComplaints(prev => [...prev, filtered[i]]);
        }

        setProcessingIndex(-1);
        setIsFiltering(false);
        setShowFiltered(true);
    };

    const formatTimestamp = (timestamp) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now - date;
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

        if (diffHours < 1) {
            const diffMins = Math.floor(diffMs / (1000 * 60));
            return `${diffMins} minutes ago`;
        } else if (diffHours < 24) {
            return `${diffHours} hours ago`;
        } else {
            return formatDate(timestamp);
        }
    };

    return (
        <motion.div
            className="complaints-page"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            <div className="complaints-header">
                <div>
                    <h2>Anonymous Student Complaints</h2>
                    <p className="complaints-subtitle">
                        {complaints.length} total complaints • {filteredComplaints.length} filtered
                    </p>
                </div>
                <motion.button
                    className="btn btn-primary filter-btn"
                    onClick={handleFilterComplaints}
                    disabled={isFiltering}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    {isFiltering ? (
                        <>
                            <span className="spinner"></span>
                            AI Filtering...
                        </>
                    ) : (
                        <>
                            ✨ Show Filtered Complaints
                        </>
                    )}
                </motion.button>
            </div>

            <div className="complaints-container">
                {/* Left Side - All Complaints */}
                <div className="complaints-section all-complaints">
                    <h3>All Complaints</h3>
                    <motion.div
                        className="complaints-list"
                        variants={staggerContainer}
                        initial="initial"
                        animate="animate"
                    >
                        {complaints.map((complaint, index) => (
                            <motion.div
                                key={complaint.id}
                                className="complaint-card"
                                variants={staggerItem}
                                whileHover={{ scale: 1.02, x: 5 }}
                            >
                                <div className="complaint-header-info">
                                    <span className="complaint-id">{complaint.id}</span>
                                    <span className="complaint-time">
                                        {formatTimestamp(complaint.timestamp)}
                                    </span>
                                </div>
                                <p className="complaint-message">{complaint.message}</p>
                                <div className="complaint-footer">
                                    <span
                                        className="complaint-category"
                                        style={{ backgroundColor: getCategoryColor(complaint.category) }}
                                    >
                                        {complaint.category}
                                    </span>
                                    {complaint.isAbusive && (
                                        <span className="complaint-badge abusive">Abusive</span>
                                    )}
                                    {complaint.importance === 'low' && (
                                        <span className="complaint-badge low-importance">Low Priority</span>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Right Side - Filtered Complaints */}
                <div className="complaints-section filtered-complaints">
                    <div className="filtered-header">
                        <h3>🤖 AI Filtered Complaints</h3>
                        <p className="filtered-description">
                            Important complaints only • Abusive & spam filtered out
                        </p>
                    </div>

                    <AnimatePresence mode="wait">
                        {!showFiltered && !isFiltering && (
                            <motion.div
                                className="empty-state"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                            >
                                <div className="empty-icon">✨</div>
                                <p>Click "Show Filtered Complaints" to see AI-filtered results</p>
                            </motion.div>
                        )}

                        {isFiltering && (
                            <motion.div
                                className="filtering-state"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div className="ai-animation">
                                    <motion.div
                                        className="ai-brain"
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            rotate: [0, 180, 360],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        }}
                                    >
                                        🧠
                                    </motion.div>
                                    <p className="ai-text">AI is analyzing complaints...</p>
                                    <div className="ai-progress">
                                        <motion.div
                                            className="ai-progress-bar"
                                            initial={{ width: 0 }}
                                            animate={{ width: '100%' }}
                                            transition={{ duration: 2 }}
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {showFiltered && (
                            <motion.div
                                className="filtered-list"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                <AnimatePresence>
                                    {filteredComplaints.map((complaint, index) => (
                                        <motion.div
                                            key={complaint.id}
                                            className="complaint-card filtered-card"
                                            initial={{ opacity: 0, x: 100, scale: 0.8 }}
                                            animate={{
                                                opacity: 1,
                                                x: 0,
                                                scale: 1,
                                                transition: {
                                                    type: "spring",
                                                    stiffness: 100,
                                                    damping: 15
                                                }
                                            }}
                                            whileHover={{ scale: 1.03, boxShadow: "0 8px 30px rgba(14, 165, 233, 0.3)" }}
                                        >
                                            <motion.div
                                                className="magic-sparkle"
                                                initial={{ opacity: 0, scale: 0 }}
                                                animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
                                                transition={{ duration: 0.6 }}
                                            >
                                                ✨
                                            </motion.div>
                                            <div className="complaint-header-info">
                                                <span className="complaint-id">{complaint.id}</span>
                                                <span className="complaint-time">
                                                    {formatTimestamp(complaint.timestamp)}
                                                </span>
                                            </div>
                                            <p className="complaint-message">{complaint.message}</p>
                                            <div className="complaint-footer">
                                                <span
                                                    className="complaint-category"
                                                    style={{ backgroundColor: getCategoryColor(complaint.category) }}
                                                >
                                                    {complaint.category}
                                                </span>
                                                <span className="complaint-badge verified">✓ Verified</span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
};

export default Complaints;
