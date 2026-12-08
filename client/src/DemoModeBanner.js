import React, { useEffect, useState } from 'react';
import api from './api';

// Shows a clear warning whenever the API is running on its built-in sample data,
// so a demo can never be mistaken for a database-backed deployment.
export default function DemoModeBanner() {
  const [isDemo, setIsDemo] = useState(false);

  useEffect(() => {
    let active = true;
    api.get('/api/health')
      .then((res) => { if (active) setIsDemo(res.data && res.data.mode === 'demo'); })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  if (!isDemo) return null;
  return (
    <div
      role="status"
      style={{
        background: '#FEF3C7', color: '#78350F', borderBottom: '1px solid #F59E0B',
        padding: '8px 16px', fontSize: '14px', textAlign: 'center', fontWeight: 600,
      }}
    >
      Demo mode: showing built-in sample data. No database is connected and changes are not saved.
    </div>
  );
}
