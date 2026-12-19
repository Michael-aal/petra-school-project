import '../page-styles/GatePage.css';
import { useState } from "react";
import { 
  ShieldCheck, Clock, Search, AlertTriangle
} from "lucide-react";

export default function GatePage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="gate-monitoring-page">
      {/* Header */}
      <div className="gate-header">
        <div className="gate-header-left">
          <div className="gate-title-group">
            <ShieldCheck size={24} />
            <div>
              <h2>Gate Monitoring</h2>
              <p>Real-time student entry and exit tracking</p>
            </div>
          </div>
        </div>
        
        <div className="gate-search">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search student or class..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            disabled
          />
        </div>
      </div>

      <div className="gate-content-grid">
        <div className="gate-feed-panel">
          <div className="panel-header">
            <h3><Clock size={18} /> Recent Activity</h3>
            <span className="feed-count">Integration required</span>
          </div>
          <div className="empty-feed">
            <AlertTriangle size={24} />
            <p>Gate monitoring is not connected to a live entry/exit system.</p>
          </div>
        </div>
        <div className="gate-manual-panel">
          <div className="panel-header">
            <h3>Manual Gate Logging</h3>
          </div>
          <p className="manual-description">
            Manual logging is unavailable until a tenant-scoped audit-backed gate API is implemented.
          </p>
          <div className="security-notice">
            <AlertTriangle size={14} />
            <span>No movement data is fabricated or persisted from this screen.</span>
          </div>
        </div>

      </div>
    </div>
  );
}
