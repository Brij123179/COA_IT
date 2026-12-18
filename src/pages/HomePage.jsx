import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';

export default function HomePage({ data, setActivePage }) {
  const { meta, courseOutcomes = [], facultyData, resourcePersons = [], articulationMatrix } = data;
  const facultyList = facultyData?.facultyList || resourcePersons || [];

  const [showMatrix, setShowMatrix] = useState(false);

  return (
    <div className="home-page-container">
      {/* 1. Hero Section */}
      <section className="hero-section" style={{ padding: '3.5rem 0 2.5rem' }}>
        <div className="container">
          <div style={{ maxWidth: '900px' }}>
            {/* Hero Copy */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <span className="badge badge-cyan">{meta?.shortCode || 'CEUC202 - COA'}</span>
              <span className="badge badge-emerald">● Active Course {meta?.academicYear || '2026-27'}</span>
              <span className="badge badge-purple">{meta?.semester || 'Semester IV'}</span>
            </div>

            <h1 style={{ marginBottom: '1.25rem', lineHeight: '1.18' }}>
              {meta?.code} : {meta?.name}
            </h1>

            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.7' }}>
              {meta?.description || (
                <>
                  Official course portal for <strong>{meta?.name}</strong> at Department of Information Technology, CSPIT, CHARUSAT.
                </>
              )}
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              <a
                href={meta?.syllabusPdfUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-lg"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Download Syllabus PDF
              </a>

              <button className="btn btn-secondary btn-lg" onClick={() => setActivePage('syllabus')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </svg>
                Course Syllabus
              </button>

              <button className="btn btn-outline" onClick={() => setActivePage('lessons')}>
                Lesson Planning
              </button>

              <button className="btn btn-outline" onClick={() => setActivePage('theory')}>
                Theory Assessment
              </button>

              <button className="btn btn-outline" onClick={() => setActivePage('materials')}>
                Materials & Resources
              </button>
            </div>

            {/* Quick Info Statistics Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 120px), 1fr))', gap: '1.5rem', paddingTop: '1.75rem', borderTop: '1px solid var(--border-subtle)', maxWidth: '750px' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.85rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  3.0
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 700 }}>
                  Credits (3L + 0P)
                </div>
              </div>

              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.85rem', fontWeight: 800, color: 'var(--accent-primary)' }}>
                  45
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 700 }}>
                  Lecture Hours
                </div>
              </div>

              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.85rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>
                  5
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 700 }}>
                  Course Outcomes
                </div>
              </div>

              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.85rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>
                  100
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 700 }}>
                  Total Marks
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Course Outcomes Section (CO1 to CO5) */}
      <section style={{ padding: '3.5rem 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <SectionHeader
            tag="Pedagogical Blueprint"
            title="Course Outcomes (COs)"
            subtitle="Essential competencies, hardware design principles, and performance analysis skills acquired through CEUC202."
            rightContent={
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setShowMatrix(!showMatrix)}
              >
                {showMatrix ? 'Hide PO/PSO Articulation' : 'View PO/PSO Articulation Matrix'}
              </button>
            }
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.25rem', marginBottom: showMatrix ? '2rem' : '0' }}>
            {courseOutcomes.map((co) => (
              <div
                key={co.code}
                className="card"
                style={{
                  borderLeft: '4px solid var(--accent-primary)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '1.5rem'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                    <span className="badge badge-blue" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
                      {co.code}
                    </span>
                    <span className="badge badge-emerald" style={{ fontSize: '0.72rem' }}>
                      {co.bloomLevel}
                    </span>
                  </div>
                  <h4 style={{ fontSize: '1.05rem', margin: '0 0 0.5rem', color: 'var(--text-primary)' }}>
                    {co.title}
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                    {co.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Articulation Matrix Table */}
          {showMatrix && articulationMatrix && (
            <div className="card card-glass" style={{ border: '1px solid var(--border-medium)', padding: '1.75rem', marginTop: '1.5rem', overflowX: 'auto' }}>
              <div style={{ marginBottom: '1rem' }}>
                <span className="badge badge-purple" style={{ marginBottom: '0.4rem' }}>Program Outcomes & Specific Outcomes Mapping</span>
                <h4 style={{ fontSize: '1.15rem', margin: 0 }}>Course Articulation Matrix (CEUC202: COA)</h4>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', margin: '0.25rem 0 0' }}>
                  Correlation Levels: <strong>1: Slight (Low)</strong>, <strong>2: Moderate (Medium)</strong>, <strong>3: Substantial (High)</strong>. "-" indicates no correlation.
                </p>
              </div>

              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem', textAlign: 'center' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '2px solid var(--border-medium)' }}>
                    {articulationMatrix.headers.map((h, idx) => (
                      <th key={idx} style={{ padding: '0.65rem 0.5rem', color: 'var(--text-primary)', fontWeight: 700 }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {articulationMatrix.rows.map((r, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-subtle)', background: idx % 2 === 0 ? 'transparent' : '#f8fafc80' }}>
                      <td style={{ padding: '0.65rem 0.5rem', fontWeight: 700, color: 'var(--accent-primary)', fontFamily: 'var(--font-mono)' }}>
                        {r.co}
                      </td>
                      {r.scores.map((sc, scIdx) => (
                        <td key={scIdx} style={{ padding: '0.65rem 0.5rem', fontWeight: sc !== '-' ? 700 : 400, color: sc !== '-' ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                          {sc}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* 3. Teaching & Examination Scheme Section */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <SectionHeader
            tag="Evaluation Framework"
            title="Teaching & Examination Scheme"
            subtitle="Academic weightage, contact hours, and credit distribution approved by Academic Council."
          />

          <div className="card card-glass" style={{ border: '1px solid var(--border-medium)', padding: '2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem' }}>

              {/* Theory Scheme */}
              <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h4 style={{ margin: 0, fontSize: '1.15rem' }}>Theory Examination</h4>
                  <span className="badge badge-blue">100 Marks (3 Hrs/Week)</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.45rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Theory Continuous Assessment (CIE):</span>
                    <strong style={{ color: 'var(--text-primary)' }}>50 Marks</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: '1rem', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    <span>• Tablet-Based Exam:</span>
                    <span>20 Marks</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: '1rem', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    <span>• GATE Based Assignments + Viva:</span>
                    <span>10 Marks</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: '1rem', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    <span>• Continuous Assessment Test:</span>
                    <span>10 Marks</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: '1rem', fontSize: '0.84rem', color: 'var(--text-muted)', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.45rem' }}>
                    <span>• XR Based COA Concept Demonstration:</span>
                    <span>10 Marks</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.2rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>University End-Semester Exam:</span>
                    <strong style={{ color: 'var(--accent-primary)' }}>50 Marks</strong>
                  </div>
                </div>
              </div>

              {/* Course Objectives & Prerequisites */}
              <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h4 style={{ margin: 0, fontSize: '1.15rem' }}>Course Objectives</h4>
                  <span className="badge badge-emerald">Pre-req: Digital Electronics</span>
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.55' }}>
                  {(meta?.objectives || []).map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
              </div>

            </div>

            <div style={{ marginTop: '1.75rem', padding: '1.15rem', background: '#eff6ff', borderRadius: 'var(--radius-md)', border: '1px solid #bfdbfe', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <strong style={{ color: 'var(--accent-primary)', fontSize: '1rem' }}>Total Course Weightage: 100 Marks (3.0 Credits)</strong>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                  3 Theory Hours / Week • 0 Practical / Tutorial • 45 Total Teaching Hours
                </div>
              </div>
              <button className="btn btn-primary btn-sm" onClick={() => setActivePage('theory')}>
                Explore Theory Criteria ➔
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Course Faculty Team Section */}
      <section style={{ padding: '3.5rem 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <SectionHeader
            tag="Course Instructor"
            title="Resource Person"
            subtitle="Department of Information Technology, Chandubhai S. Patel Institute of Technology (CSPIT), CHARUSAT."
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.5rem', maxWidth: '580px' }}>
            {facultyList.map((fac, idx) => (
              <div
                key={idx}
                className="card"
                style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1.5rem' }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'var(--grad-primary)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    fontFamily: 'var(--font-mono)',
                    flexShrink: 0,
                    boxShadow: '0 4px 12px #2563eb33'
                  }}
                >
                  {fac.initials}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem', flexWrap: 'wrap' }}>
                    <h4 style={{ margin: 0, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                      {fac.name}
                    </h4>
                    <span className="badge badge-purple" style={{ fontSize: '0.68rem' }}>Course Faculty</span>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '0.3rem' }}>
                    {fac.role}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                    {fac.department}
                  </div>
                  {fac.email && (
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.4rem', fontFamily: 'var(--font-mono)' }}>
                      <a href={`mailto:${fac.email}`} style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>
                        ✉️ {fac.email}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
