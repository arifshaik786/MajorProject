// Fees Component
const { useState } = React;

function FeesPage({ user }) {
    const [feesData] = useState({
        semester: 'Fall 2024',
        totalFees: 75000,
        paid: 75000,
        pending: 0,
        balance: 0,
        dueDate: '2024-09-15',
        status: 'Paid',
        paymentHistory: [
            {
                id: 1,
                amount: 75000,
                date: '2024-09-10',
                mode: 'Online Transfer',
                status: 'Paid'
            }
        ]
    });

    const [feeBreakdown] = useState([
        { item: 'Tuition Fee', amount: 45000 },
        { item: 'Laboratory Fee', amount: 15000 },
        { item: 'Library Fee', amount: 5000 },
        { item: 'Development Fee', amount: 10000 }
    ]);

    const getStatusClass = (status) => {
        switch (status) {
            case 'Paid':
                return 'paid';
            case 'Pending':
                return 'pending';
            case 'Overdue':
                return 'overdue';
            default:
                return 'pending';
        }
    };

    const paidPercentage = (feesData.paid / feesData.totalFees) * 100;

    return (
        <div className="container">
            <div className="fees-container">
                <div className="fees-header">
                    <h2>Fee Details</h2>
                </div>

                <div className="fees-summary">
                    <div className="fees-summary-card paid">
                        <div className="fees-label">Total Fees</div>
                        <div className="fees-amount">₹{feesData.totalFees.toLocaleString()}</div>
                        <div className="fees-percentage">{feesData.semester}</div>
                    </div>
                    <div className="fees-summary-card paid">
                        <div className="fees-label">Fees Paid</div>
                        <div className="fees-amount">₹{feesData.paid.toLocaleString()}</div>
                        <div className="fees-percentage">{paidPercentage.toFixed(0)}% Completed</div>
                    </div>
                    <div className="fees-summary-card pending">
                        <div className="fees-label">Pending Amount</div>
                        <div className="fees-amount">₹{feesData.pending.toLocaleString()}</div>
                        <div className="fees-percentage">Due by {feesData.dueDate}</div>
                    </div>
                    <div className="fees-summary-card">
                        <div className="fees-label">Status</div>
                        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#27ae60', marginBottom: '5px' }}>
                            ✓ {feesData.status}
                        </div>
                        <div className="fees-percentage">No Outstanding Balance</div>
                    </div>
                </div>

                <div className="payment-chart">
                    <h3>Fee Payment Progress</h3>
                    <div className="chart-bars">
                        <div className="chart-bar paid" style={{ height: `${paidPercentage}%` }}>
                            {paidPercentage.toFixed(0)}%
                        </div>
                        <div className="chart-bar pending" style={{ height: `${100 - paidPercentage}%` }}>
                            {(100 - paidPercentage).toFixed(0)}%
                        </div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                        <div><span style={{ color: '#27ae60' }}>●</span> Paid</div>
                        <div><span style={{ color: '#f39c12' }}>●</span> Pending</div>
                    </div>
                </div>

                <div className="payment-history">
                    <h3>Fee Breakdown</h3>
                    {feeBreakdown.map((fee, index) => (
                        <div key={index} className="payment-item">
                            <div style={{ flex: 1 }}>
                                <div className="payment-info">
                                    <h4>{fee.item}</h4>
                                </div>
                            </div>
                            <div className="payment-amount">₹{fee.amount.toLocaleString()}</div>
                        </div>
                    ))}
                </div>

                <div className="payment-history">
                    <h3>Payment History</h3>
                    {feesData.paymentHistory.length > 0 ? (
                        feesData.paymentHistory.map((payment, index) => (
                            <div key={index} className={`payment-item ${payment.status.toLowerCase()}`}>
                                <div className="payment-info">
                                    <h4>{payment.mode}</h4>
                                    <p>Payment ID: TXN{payment.id.toString().padStart(6, '0')}</p>
                                    <div className="payment-date">{new Date(payment.date).toLocaleDateString()}</div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div className="payment-amount">₹{payment.amount.toLocaleString()}</div>
                                    <span className={`fees-status ${payment.status.toLowerCase()}`}>
                                        {payment.status}
                                    </span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ padding: '20px', textAlign: 'center', color: '#7f8c8d' }}>
                            No payment history available
                        </div>
                    )}
                </div>

                <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#d6eaf8', borderRadius: '6px', borderLeft: '4px solid #3498db' }}>
                    <strong>ℹ️ Payment Instructions:</strong>
                    <p style={{ marginTop: '10px', fontSize: '14px' }}>
                        You can pay your fees through online transfer, cheque, or credit card. For more details, contact the administration office.
                    </p>
                </div>
            </div>
        </div>
    );
}

window.FeesPage = FeesPage;
