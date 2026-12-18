import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import EmptyState from '../components/EmptyState';

export default function SyllabusPage({ data }) {
  const { lessonPlanning = {}, meta, materialsData = {}, articulationMatrix } = data;
  const { units = [], prerequisitesList = [] } = lessonPlanning;
  const { textbooks = [], referenceBooks = [] } = materialsData;

  // 'all' | 'prereq' | '1' | '2' | '3' | '4' | '5'
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showMatrix, setShowMatrix] = useState(false);

  const filteredUnits = units.filter((u) => {
    const matchTab = activeTab === 'all' || u.unit.toString() === activeTab;
    const matchSearch =
      !searchQuery.trim() ||
      u.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.topics?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchTab && matchSearch;
  });

  const filteredPrereqs = prerequisitesList.filter((p) => {
    if (activeTab !== 'all' && activeTab !== 'prereq') return false;
    if (!searchQuery.trim()) return true;
    return (
      p.topic?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.reference?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const totalHours = units.reduce((acc, u) => acc + (u.hours || 0), 0);

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      <SectionHeader
        tag="Academic Curriculum"
        title="Course Syllabus"
        subtitle={`Course: ${meta?.code} • ${meta?.name} • Faculty: ${data?.facultyData?.coordinator || 'Dr. Aneri Pandya'}`}
        rightContent={
          <a
            href={meta?.syllabusPdfUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-sm"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Official Syllabus PDF ↗
          </a>
        }
      />

      {/* Curriculum Summary Banner */}
      <div
        className="card card-glass"
        style={{
          marginBottom: '2.5rem',
          padding: '1.5rem 1.75rem',
          border: '1px solid var(--border-medium)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
            Curriculum Structure
          </span>
          <h3 style={{ margin: '0.2rem 0 0', fontSize: '1.25rem' }}>
            5 Core Units • {totalHours} Total Teaching Hours • Mapped to CO1–CO5
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <span className="badge badge-purple">5 Syllabus Units</span>
          <span className="badge badge-blue">{totalHours} Lecture Hours</span>
          <span className="badge badge-emerald">3.0 Credits (3L + 0P)</span>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setShowMatrix(!showMatrix)}
          >
            {showMatrix ? 'Hide PO Matrix' : 'PO/PSO Matrix'}
          </button>
        </div>
      </div>

      {/* PO/PSO Matrix Drawer if open */}
      {showMatrix && articulationMatrix && (
        <div className="card card-glass" style={{ border: '1px solid var(--border-medium)', padding: '1.5rem', marginBottom: '2.5rem', overflowX: 'auto' }}>
          <div style={{ marginBottom: '0.85rem' }}>
            <span className="badge badge-purple" style={{ marginBottom: '0.35rem' }}>Accreditation & Curriculum Mapping</span>
            <h4 style={{ fontSize: '1.1rem', margin: 0 }}>Course Articulation Matrix (CO-PO-PSO)</h4>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'center' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid var(--border-medium)' }}>
                {articulationMatrix.headers.map((h, idx) => (
                  <th key={idx} style={{ padding: '0.6rem 0.4rem', color: 'var(--text-primary)', fontWeight: 700 }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {articulationMatrix.rows.map((r, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid var(--border-subtle)', background: idx % 2 === 0 ? 'transparent' : '#f8fafc80' }}>
                  <td style={{ padding: '0.6rem 0.4rem', fontWeight: 700, color: 'var(--accent-primary)', fontFamily: 'var(--font-mono)' }}>
                    {r.co}
                  </td>
                  {r.scores.map((sc, scIdx) => (
                    <td key={scIdx} style={{ padding: '0.6rem 0.4rem', fontWeight: sc !== '-' ? 700 : 400, color: sc !== '-' ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                      {sc}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Filter Tabs & Search Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <div className="tabs-container" style={{ flexWrap: 'wrap' }}>
          <button
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Modules ({units.length + (prerequisitesList.length > 0 ? 1 : 0)})
          </button>
          <button
            className={`tab-btn ${activeTab === 'prereq' ? 'active' : ''}`}
            onClick={() => setActiveTab('prereq')}
          >
            Prerequisites ({prerequisitesList.length})
          </button>
          {units.map((u) => (
            <button
              key={u.unit}
              className={`tab-btn ${activeTab === u.unit.toString() ? 'active' : ''}`}
              onClick={() => setActiveTab(u.unit.toString())}
            >
              Unit {u.unit} ({u.hours}h)
            </button>
          ))}
        </div>

        <div className="search-bar" style={{ maxWidth: '320px', width: '100%' }}>
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search syllabus topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Prerequisites Section */}
      {filteredPrereqs.length > 0 && (
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <span className="badge badge-purple" style={{ fontSize: '0.85rem' }}>Prerequisite Foundation</span>
            <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Course Prerequisites & Preparatory Topics</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.25rem' }}>
            {filteredPrereqs.map((pr) => (
              <div key={pr.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '1.25rem' }}>
                <div>
                  <h4 style={{ fontSize: '1rem', margin: '0 0 0.5rem', color: 'var(--text-primary)' }}>
                    {pr.topic}
                  </h4>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    Reference: {pr.reference}
                  </div>
                </div>
                {pr.url && (
                  <a
                    href={pr.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline btn-sm"
                    style={{ marginTop: '1rem', width: 'fit-content' }}
                  >
                    Explore Tool / Guide ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Units List */}
      {filteredUnits.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {filteredUnits.map((u) => (
            <div
              key={u.unit}
              className="card"
              style={{
                borderTop: '4px solid var(--accent-primary)',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem'
              }}
            >
              {/* Unit Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.25rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                    <span className="badge badge-blue" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
                      Unit 0{u.unit}
                    </span>
                    <span className="badge badge-emerald">
                      Exam Weightage: {u.weightage}
                    </span>
                    <span className="badge badge-cyan">
                      Mapped to {u.coMapped}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.45rem', margin: '0 0 0.35rem', color: 'var(--text-primary)' }}>
                    {u.title}
                  </h3>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="badge badge-purple" style={{ fontSize: '0.9rem', padding: '0.4rem 0.9rem' }}>
                    ⏳ {u.hours} Teaching Hours
                  </span>
                </div>
              </div>

              {/* Topics Breakdown */}
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Curriculum Topics & Detailed Subtopics:
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {u.topics.map((topic, tIdx) => (
                    <div
                      key={tIdx}
                      style={{
                        padding: '0.85rem 1.15rem',
                        background: '#f8fafc',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-subtle)',
                        fontSize: '0.92rem',
                        lineHeight: '1.6',
                        color: 'var(--text-primary)'
                      }}
                    >
                      {topic}
                    </div>
                  ))}
                </div>
              </div>

              {/* Self Study & Recommended Reading Links */}
              {u.selfStudyLinks && u.selfStudyLinks.length > 0 && (
                <div style={{ background: '#eff6ff', borderRadius: 'var(--radius-md)', border: '1px solid #bfdbfe', padding: '1.25rem' }}>
                  <div style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.65rem' }}>
                    🔗 Recommended Self-Study & Simulation Links
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                    {u.selfStudyLinks.map((link, lIdx) => (
                      <a
                        key={lIdx}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary btn-sm"
                        style={{ fontSize: '0.8rem', background: '#ffffff' }}
                      >
                        {link.name} ↗
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No syllabus topics found"
          description={`No curriculum modules matched your search query "${searchQuery}".`}
          onClear={() => {
            setSearchQuery('');
            setActiveTab('all');
          }}
        />
      )}

      {/* Textbooks & Reference Literature Section */}
      <section style={{ marginTop: '4rem' }}>
        <SectionHeader
          tag="Course Bibliography"
          title="Prescribed Textbooks & Reference Literature"
          subtitle="Official literature prescribed by CHARUSAT Board of Studies for ITUC202."
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {textbooks.map((tb) => (
            <div key={tb.id} className="card" style={{ borderLeft: '4px solid var(--accent-primary)', padding: '1.5rem' }}>
              <span className="badge badge-blue" style={{ marginBottom: '0.65rem' }}>{tb.type}</span>
              <h4 style={{ fontSize: '1.15rem', margin: '0 0 0.4rem', color: 'var(--text-primary)' }}>
                {tb.title}
              </h4>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                Authors: <strong>{tb.authors}</strong>
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                {tb.edition} • {tb.publisher}
              </div>
            </div>
          ))}
        </div>

        <div className="card card-glass" style={{ border: '1px solid var(--border-medium)', padding: '2rem' }}>
          <h4 style={{ fontSize: '1.15rem', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
            Additional Reference Literature
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {referenceBooks.map((rb) => (
              <div key={rb.id} style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.2rem' }}>
                  <strong style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{rb.title}</strong>
                  <span className="badge badge-purple">{rb.edition}</span>
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  By {rb.authors} — {rb.publisher}
                </div>
                {rb.description && (
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    {rb.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
