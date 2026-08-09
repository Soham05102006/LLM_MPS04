// AI-powered complaint filtering logic

// Keywords for detecting abusive content
const abusiveKeywords = [
    'stupid', 'hate', 'worst', 'idiot', 'dumb', 'useless',
    'terrible', 'horrible', 'sucks', 'trash', 'garbage'
];

// Keywords for detecting non-important complaints
const nonImportantKeywords = [
    'whatever', 'don\'t care', 'boring', 'meh', 'ok', 'fine'
];

// Keywords for important complaints
const importantKeywords = [
    'need', 'request', 'urgent', 'important', 'broken', 'not working',
    'issue', 'problem', 'help', 'please', 'require', 'insufficient',
    'maintenance', 'repair', 'fix'
];

/**
 * AI Filter to detect abusive content
 * @param {string} message - The complaint message
 * @returns {boolean} - True if abusive
 */
export const isAbusive = (message) => {
    const lowerMessage = message.toLowerCase();
    return abusiveKeywords.some(keyword => lowerMessage.includes(keyword));
};

/**
 * AI Filter to detect non-important complaints
 * @param {string} message - The complaint message
 * @returns {boolean} - True if non-important
 */
export const isNonImportant = (message) => {
    const lowerMessage = message.toLowerCase();

    // Check if message is too short (less than 20 characters)
    if (message.trim().length < 20) return true;

    // Check for non-important keywords
    return nonImportantKeywords.some(keyword => lowerMessage.includes(keyword));
};

/**
 * Calculate importance score (0-100)
 * @param {string} message - The complaint message
 * @returns {number} - Importance score
 */
export const calculateImportanceScore = (message) => {
    const lowerMessage = message.toLowerCase();
    let score = 50; // Base score

    // Add points for important keywords
    importantKeywords.forEach(keyword => {
        if (lowerMessage.includes(keyword)) {
            score += 10;
        }
    });

    // Deduct points for non-important indicators
    if (message.trim().length < 30) score -= 20;
    if (isNonImportant(message)) score -= 30;
    if (isAbusive(message)) score -= 40;

    // Add points for length (detailed complaints are usually important)
    if (message.length > 100) score += 15;
    if (message.length > 150) score += 10;

    // Ensure score is within 0-100
    return Math.max(0, Math.min(100, score));
};

/**
 * Main AI filtering function
 * Filters out abusive and non-important complaints
 * @param {Array} complaints - Array of complaint objects
 * @returns {Array} - Filtered complaints
 */
export const filterComplaints = (complaints) => {
    return complaints.filter(complaint => {
        // Filter out abusive complaints
        if (isAbusive(complaint.message)) return false;

        // Filter out non-important complaints
        if (isNonImportant(complaint.message)) return false;

        // Calculate importance score
        const score = calculateImportanceScore(complaint.message);

        // Only include complaints with score >= 50
        return score >= 50;
    });
};

/**
 * Categorize complaint by content
 * @param {string} message - The complaint message
 * @returns {string} - Category name
 */
export const categorizeComplaint = (message) => {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('projector') ||
        lowerMessage.includes('computer') ||
        lowerMessage.includes('lab') ||
        lowerMessage.includes('wifi') ||
        lowerMessage.includes('internet') ||
        lowerMessage.includes('equipment')) {
        return 'infrastructure';
    }

    if (lowerMessage.includes('homework') ||
        lowerMessage.includes('study') ||
        lowerMessage.includes('exam') ||
        lowerMessage.includes('lecture') ||
        lowerMessage.includes('material')) {
        return 'academic';
    }

    if (lowerMessage.includes('cafeteria') ||
        lowerMessage.includes('library') ||
        lowerMessage.includes('parking') ||
        lowerMessage.includes('water') ||
        lowerMessage.includes('ac')) {
        return 'facilities';
    }

    return 'general';
};

/**
 * Get category color
 * @param {string} category - Category name
 * @returns {string} - CSS color variable
 */
export const getCategoryColor = (category) => {
    switch (category) {
        case 'infrastructure':
            return 'var(--danger-500)';
        case 'academic':
            return 'var(--primary-500)';
        case 'facilities':
            return 'var(--warning-500)';
        default:
            return 'var(--gray-500)';
    }
};

/**
 * Simulate AI processing delay for animation effect
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise}
 */
export const simulateAIProcessing = (ms = 2000) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};
