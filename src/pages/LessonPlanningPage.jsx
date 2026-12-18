import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';

export default function LessonPlanningPage({ data }) {
  const [unitFilter, setUnitFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const lessonPlanning = data?.lessonPlanning || {};
  const { lectures = [], units = [], previewUrl, localXlsxUrl } = lessonPlanning;

  const filteredLectures = lectures.filter((lec) => {
    const matchUnit = unitFilter === 'all' || lec.unit.toString() === unitFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchSearch =
      !q ||
      lec.id.toLowerCase().includes(q) ||
      lec.topic.toLowerCase().includes(q) ||
      lec.detail.toLowerCase().includes(q) ||
      lec.ref.toLowerCase().includes(q) ||
      lec.co.toLowerCase().includes(q);
    return matchUnit && matchSearch;
  });

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      <SectionHeader
        tag="Academic Delivery"
        title="Lesson Planning"
        subtitle={`Faculty: ${data?.facultyData?.coordinator || 'Dr. Aneri Pandya'} (Assistant Professor) • Course: ${data?.meta?.code || 'ITUC202'} • 45 Teaching Hours`}
        rightContent={
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            {localXlsxUrl && (
              <a
                href={localXlsxUrl}
                download
                className="btn btn-primary btn-sm"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Download Excel Plan
              </a>
            )}
            {previewUrl && (
              <a
                href={previewUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                Open Sheet Preview ↗
              </a>
            )}
          </div>
        }
      />

      {/* Embedded Google Drive Excel Preview Section */}
      <div className="card card-glass" style={{ border: '1px solid var(--border-medium)', padding: '1.5rem', marginBottom: '3.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <div>
            <span className="badge badge-emerald" style={{ marginBottom: '0.25rem' }}>Official Lesson Plan Document</span>
            <h3 style={{ fontSize: '1.25rem', margin: 0 }}>
              ITUC202: Computer Organization and Architecture — Lesson Plan
            </h3>
          </div>
          <span className="badge badge-blue">45 Lectures • 5 Units</span>
        </div>

        {/* Iframe View */}
        <div style={{ position: 'relative', width: '100%', height: '500px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-subtle)', background: '#ffffff' }}>
          {previewUrl ? (
            <iframe
              src={previewUrl}
              title="ITUC202 COA Lesson Plan"
              style={{ width: '100%', height: '100%', border: 'none' }}
              allow="clipboard-write"
            />
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
              Lesson plan preview unavailable.
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
          <span>If the embedded sheet requires sign-in or does not load, browse the complete 45-lecture schedule below or download the Excel file.</span>
          <a href={previewUrl} target="_blank" rel="noreferrer" style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>
            Open in Google Drive ↗
          </a>
        </div>
      </div>

      {/* Interactive 45-Lecture Schedule Table */}
      <section>
        <SectionHeader
          tag="Lecture-by-Lecture Schedule"
          title="45-Hour Teaching Plan (L01 – L45)"
          subtitle="Detailed unit-wise lecture breakdown including topics, teaching aids, textbook references, and CO mapping."
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          <div className="tabs-container" style={{ flexWrap: 'wrap' }}>
            <button
              className={`tab-btn ${unitFilter === 'all' ? 'active' : ''}`}
              onClick={() => setUnitFilter('all')}
            >
              All ({lectures.length})
            </button>
            {units.map((u) => (
              <button
                key={u.unit}
                className={`tab-btn ${unitFilter === u.unit.toString() ? 'active' : ''}`}
                onClick={() => setUnitFilter(u.unit.toString())}
              >
                Unit {u.unit} ({u.hours}h)
              </button>
            ))}
          </div>

          <div className="search-bar" style={{ maxWidth: '300px', width: '100%' }}>
            <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Search lectures or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="card" style={{ padding: 0, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid var(--border-medium)' }}>
                <th style={{ padding: '0.85rem 1rem', whiteSpace: 'nowrap' }}>Lec</th>
                <th style={{ padding: '0.85rem 0.75rem', whiteSpace: 'nowrap' }}>Unit</th>
                <th style={{ padding: '0.85rem 1rem', minWidth: '220px' }}>Topic & Details</th>
                <th style={{ padding: '0.85rem 1rem', minWidth: '140px' }}>Teaching Aids</th>
                <th style={{ padding: '0.85rem 1rem', minWidth: '150px' }}>Reference</th>
                <th style={{ padding: '0.85rem 1rem', whiteSpace: 'nowrap' }}>CO</th>
              </tr>
            </thead>
            <tbody>
              {filteredLectures.map((lec, idx) => (
                <tr key={lec.id} style={{ borderBottom: '1px solid var(--border-subtle)', background: idx % 2 === 0 ? 'transparent' : '#f8fafc80' }}>
                  <td style={{ padding: '0.85rem 1rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent-primary)', whiteSpace: 'nowrap' }}>
                    {lec.id}
                  </td>
                  <td style={{ padding: '0.85rem 0.75rem', whiteSpace: 'nowrap' }}>
                    <span className="badge badge-purple">Unit {lec.unit}</span>
                  </td>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>{lec.topic}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.45' }}>{lec.detail}</div>
                  </td>
                  <td style={{ padding: '0.85rem 1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {lec.aids}
                  </td>
                  <td style={{ padding: '0.85rem 1rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {lec.ref}
                  </td>
                  <td style={{ padding: '0.85rem 1rem', whiteSpace: 'nowrap' }}>
                    <span className="badge badge-cyan">{lec.co}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
