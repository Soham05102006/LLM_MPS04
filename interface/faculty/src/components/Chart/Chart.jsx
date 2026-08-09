import React, { useEffect, useRef } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Line, Bar, Pie, Doughnut } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import './Chart.css';

// Register ChartJS components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

const Chart = ({ type = 'line', data, options = {}, title }) => {
    const chartRef = useRef(null);

    const defaultOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: 'var(--dark-text-secondary)',
                    font: {
                        family: 'var(--font-family)',
                        size: 12
                    }
                }
            },
            tooltip: {
                backgroundColor: 'var(--dark-surface)',
                titleColor: 'var(--dark-text)',
                bodyColor: 'var(--dark-text-secondary)',
                borderColor: 'var(--dark-border)',
                borderWidth: 1,
                padding: 12,
                displayColors: true,
                callbacks: {
                    label: function (context) {
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed.y !== null) {
                            label += context.parsed.y;
                        }
                        return label;
                    }
                }
            }
        },
        scales: type !== 'pie' && type !== 'doughnut' ? {
            x: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)',
                    borderColor: 'rgba(255, 255, 255, 0.1)'
                },
                ticks: {
                    color: 'var(--dark-text-secondary)',
                    font: {
                        family: 'var(--font-family)',
                        size: 11
                    }
                }
            },
            y: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)',
                    borderColor: 'rgba(255, 255, 255, 0.1)'
                },
                ticks: {
                    color: 'var(--dark-text-secondary)',
                    font: {
                        family: 'var(--font-family)',
                        size: 11
                    }
                }
            }
        } : {},
        animation: {
            duration: 1000,
            easing: 'easeInOutQuart'
        },
        ...options
    };

    const renderChart = () => {
        switch (type) {
            case 'bar':
                return <Bar ref={chartRef} data={data} options={defaultOptions} />;
            case 'pie':
                return <Pie ref={chartRef} data={data} options={defaultOptions} />;
            case 'doughnut':
                return <Doughnut ref={chartRef} data={data} options={defaultOptions} />;
            case 'line':
            default:
                return <Line ref={chartRef} data={data} options={defaultOptions} />;
        }
    };

    return (
        <motion.div
            className="chart-container card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            {title && <h3 className="chart-title">{title}</h3>}
            <div className="chart-wrapper">
                {renderChart()}
            </div>
        </motion.div>
    );
};

export default Chart;
