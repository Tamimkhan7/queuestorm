import { useState } from 'react';
import { analyzeTicket, logout } from '../api';

const SAMPLE = {
  ticket_id: "TKT-001",
  complaint: "I sent 5000 taka to a wrong number around 2pm today",
  language: "en",
  channel: "in_app_chat",
  user_type: "customer",
  campaign_context: "boishakh_bonanza_day_1",
  transaction_history: [
    {
      transaction_id: "TXN-9101",
      timestamp: "2026-04-14T14:08:22Z",
      type: "transfer",
      amount: 5000,
      counterparty: "+8801719876543",
      status: "completed"
    }
  ]
};

export default function Dashboard({ onLogout }) {
  const [input, setInput] = useState(JSON.stringify(SAMPLE, null, 2));
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const name = localStorage.getItem('user_name') || 'Agent';

  async function handleAnalyze() {
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const payload = JSON.parse(input);
      const data = await analyzeTicket(payload);
      setResult(data);
    } catch (e) {
      setError('Invalid JSON or request failed.');
    }
    setLoading(false);
  }

  async function handleLogout() {
    await logout();
    onLogout();
  }

  const severityColor = { low: '#27ae60', medium: '#f39c12', high: '#e67e22', critical: '#c0392b' };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <span style={{ fontWeight: 600, fontSize: 18 }}>QueueStorm Investigator</span>
        <span>
          Welcome, {name} &nbsp;
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </span>
      </div>

      <div style={styles.body}>
        <div style={styles.col}>
          <h3 style={styles.label}>Ticket JSON</h3>
          <textarea
            style={styles.textarea}
            value={input}
            onChange={e => setInput(e.target.value)}
            rows={24}
          />
          <button style={styles.analyzeBtn} onClick={handleAnalyze} disabled={loading}>
            {loading ? 'Analyzing...' : 'Analyze Ticket'}
          </button>
          {error && <p style={styles.error}>{error}</p>}
        </div>

        <div style={styles.col}>
          <h3 style={styles.label}>Result</h3>
          {result && (
            <div style={styles.resultCard}>
              <Row label="Ticket ID" value={result.ticket_id} />
              <Row label="Case Type" value={result.case_type} />
              <Row label="Evidence Verdict" value={result.evidence_verdict} />
              <Row label="Relevant TXN" value={result.relevant_transaction_id ?? 'None'} />
              <Row label="Severity" value={
                <span style={{ color: severityColor[result.severity] || '#333', fontWeight: 600 }}>
                  {result.severity?.toUpperCase()}
                </span>
              } />
              <Row label="Department" value={result.department} />
              <Row label="Human Review" value={result.human_review_required ? 'Required' : 'Not Required'} />
              <Row label="Confidence" value={`${(result.confidence * 100).toFixed(0)}%`} />
              <Divider />
              <Row label="Agent Summary" value={result.agent_summary} />
              <Row label="Next Action" value={result.recommended_next_action} />
              <Divider />
              <div style={styles.replyBox}>
                <strong style={{ fontSize: 13, color: '#555' }}>Customer Reply</strong>
                <p style={{ margin: '6px 0 0', lineHeight: 1.6 }}>{result.customer_reply}</p>
              </div>
              <Divider />
              <Row label="Reason Codes" value={(result.reason_codes || []).join(', ')} />
            </div>
          )}
          {!result && !loading && (
            <div style={styles.empty}>Submit a ticket to see the analysis.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <span style={{ fontWeight: 600, fontSize: 13, color: '#555' }}>{label}: </span>
      <span style={{ fontSize: 14 }}>{value}</span>
    </div>
  );
}
function Divider() {
  return <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '12px 0' }} />;
}

const styles = {
  page: { fontFamily: 'sans-serif', minHeight: '100vh', background: '#f5f6fa' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 28px', background: '#3B5BDB', color: '#fff' },
  logoutBtn: { background: 'rgba(255,255,255,0.2)', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 14px', cursor: 'pointer' },
  body: { display: 'flex', gap: 24, padding: 24 },
  col: { flex: 1, minWidth: 0 },
  label: { fontSize: 15, fontWeight: 600, marginBottom: 8 },
  textarea: { width: '100%', fontFamily: 'monospace', fontSize: 13, padding: 12, border: '1px solid #ddd', borderRadius: 8, resize: 'vertical', boxSizing: 'border-box' },
  analyzeBtn: { marginTop: 12, width: '100%', padding: '12px', background: '#3B5BDB', color: '#fff', border: 'none', borderRadius: 8, fontSize: 15, cursor: 'pointer' },
  error: { color: '#c0392b', marginTop: 8 },
  resultCard: { background: '#fff', border: '1px solid #e0e0e0', borderRadius: 10, padding: 20 },
  replyBox: { background: '#f8f9fa', borderLeft: '3px solid #3B5BDB', padding: '10px 14px', borderRadius: 4 },
  empty: { color: '#aaa', fontSize: 15, marginTop: 40, textAlign: 'center' }
};