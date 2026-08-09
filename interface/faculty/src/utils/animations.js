// Framer Motion Animation Variants

// Page Transition Animations
export const pageVariants = {
    initial: {
        opacity: 0,
        y: 20
    },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.4,
            ease: [0.4, 0, 0.2, 1]
        }
    },
    exit: {
        opacity: 0,
        y: -20,
        transition: {
            duration: 0.3,
            ease: [0.4, 0, 0.2, 1]
        }
    }
};

// Stagger Container Animation
export const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1
        }
    }
};

// Stagger Item Animation
export const staggerItem = {
    initial: {
        opacity: 0,
        y: 20
    },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.4
        }
    }
};

// Fade In Animation
export const fadeIn = {
    initial: {
        opacity: 0
    },
    animate: {
        opacity: 1,
        transition: {
            duration: 0.5
        }
    }
};

// Scale Animation
export const scaleIn = {
    initial: {
        scale: 0.9,
        opacity: 0
    },
    animate: {
        scale: 1,
        opacity: 1,
        transition: {
            duration: 0.3
        }
    }
};

// Slide In From Left
export const slideInLeft = {
    initial: {
        x: -50,
        opacity: 0
    },
    animate: {
        x: 0,
        opacity: 1,
        transition: {
            duration: 0.4
        }
    }
};

// Slide In From Right
export const slideInRight = {
    initial: {
        x: 50,
        opacity: 0
    },
    animate: {
        x: 0,
        opacity: 1,
        transition: {
            duration: 0.4
        }
    }
};

// Hover Animation
export const hoverScale = {
    scale: 1.05,
    transition: {
        duration: 0.2
    }
};

// Tap Animation
export const tapScale = {
    scale: 0.95
};

// Count Up Animation (for numbers)
export const countUpVariants = {
    initial: {
        opacity: 0,
        scale: 0.5
    },
    animate: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        }
    }
};

// Pulse Animation (for real-time updates)
export const pulseAnimation = {
    scale: [1, 1.05, 1],
    transition: {
        duration: 1,
        repeat: Infinity,
        ease: "easeInOut"
    }
};

// Progress Bar Animation
export const progressBarVariants = {
    initial: {
        width: 0
    },
    animate: (width) => ({
        width: `${width}%`,
        transition: {
            duration: 0.8,
            ease: "easeOut"
        }
    })
};
