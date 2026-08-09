import React from 'react';
import { motion } from 'framer-motion';
import { pageVariants } from '../../utils/animations';
import { studentsData } from '../../data/mockData';
import StudentList from '../../components/StudentList/StudentList';
import './Students.css';

const Students = () => {
    return (
        <motion.div
            className="students-page"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            <div className="students-header">
                <div>
                    <h2>All Students</h2>
                    <p className="students-count">{studentsData.length} students enrolled</p>
                </div>
            </div>

            <StudentList students={studentsData} showSearch={true} />
        </motion.div>
    );
};

export default Students;
