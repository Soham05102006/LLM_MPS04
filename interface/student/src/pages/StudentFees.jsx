import React from 'react';
import data from '../data/studentData.json';

const StudentFees = () => {
    const { fees } = data;

    return (
        <div>
            <div className="sp-page-header">
                <h2>Fees</h2>
                <p>Fee breakdown, payment status, and history</p>
            </div>

            {/* Summary Cards */}
            <div className="sp-fee-summary">
                <div className="sp-fee-card total">
                    <h3>Total Fees</h3>
                    <p className="amount">₹{fees.summary.totalFees.toLocaleString('en-IN')}</p>
                </div>
                <div className="sp-fee-card paid">
                    <h3>Amount Paid</h3>
                    <p className="amount">₹{fees.summary.paidAmount.toLocaleString('en-IN')}</p>
                </div>
                <div className="sp-fee-card pending">
                    <h3>Pending Amount</h3>
                    <p className="amount">₹{fees.summary.pendingAmount.toLocaleString('en-IN')}</p>
                </div>
            </div>

            {/* Fee Breakdown */}
            <div className="sp-card sp-section">
                <div className="sp-card-header">
                    <h3 className="sp-card-title">💳 Fee Breakdown</h3>
                    <button className="sp-btn outline" onClick={() => alert('Receipt download feature coming soon!')}>
                        ⬇️ Download Receipt
                    </button>
                </div>
                <div className="sp-table-wrap">
                    <table className="sp-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Description</th>
                                <th>Amount</th>
                                <th>Due Date</th>
                                <th>Paid Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {fees.breakdown.map((fee, i) => (
                                <tr key={fee.id}>
                                    <td style={{ color: '#94a3b8' }}>{i + 1}</td>
                                    <td style={{ fontWeight: 600 }}>{fee.description}</td>
                                    <td style={{ fontWeight: 700 }}>₹{fee.amount.toLocaleString('en-IN')}</td>
                                    <td>{fee.dueDate}</td>
                                    <td>{fee.paidDate || <span style={{ color: '#94a3b8' }}>—</span>}</td>
                                    <td>
                                        <span className={`sp-badge ${fee.status === 'Paid' ? 'success' : 'danger'}`}>
                                            {fee.status === 'Paid' ? '✅ Paid' : '⏳ Unpaid'}
                                        </span>
                                    </td>
                                    <td>
                                        {fee.status === 'Paid' ? (
                                            <button className="sp-btn outline" style={{ padding: '4px 10px', fontSize: 11 }}
                                                onClick={() => alert(`Downloading receipt ${fee.receipt}...`)}>
                                                ⬇️ Receipt
                                            </button>
                                        ) : (
                                            <button className="sp-btn primary" style={{ padding: '4px 10px', fontSize: 11 }}
                                                onClick={() => alert('Redirecting to payment gateway...')}>
                                                💳 Pay Now
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Payment History */}
            <div className="sp-card">
                <div className="sp-card-header"><h3 className="sp-card-title">📜 Payment History</h3></div>
                <div className="sp-table-wrap">
                    <table className="sp-table">
                        <thead>
                            <tr>
                                <th>Transaction ID</th>
                                <th>Date</th>
                                <th>Amount</th>
                                <th>Mode</th>
                                <th>Status</th>
                                <th>Receipt</th>
                            </tr>
                        </thead>
                        <tbody>
                            {fees.paymentHistory.map((txn) => (
                                <tr key={txn.txnId}>
                                    <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{txn.txnId}</td>
                                    <td>{txn.date}</td>
                                    <td style={{ fontWeight: 700 }}>₹{txn.amount.toLocaleString('en-IN')}</td>
                                    <td>{txn.mode}</td>
                                    <td><span className="sp-badge success">✅ {txn.status}</span></td>
                                    <td>
                                        <button className="sp-btn outline" style={{ padding: '4px 10px', fontSize: 11 }}
                                            onClick={() => alert(`Downloading receipt ${txn.receipt}...`)}>
                                            ⬇️ {txn.receipt}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StudentFees;
