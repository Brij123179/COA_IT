import React from 'react';
import SectionHeader from '../components/SectionHeader';

export default function TheoryAssessmentPage({ data }) {
  const { meta, theoryAssessment = {} } = data;
  const { components = [], assignments = [], universityPapers } = theoryAssessment;

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      <SectionHeader
        tag="Academic Assessment"
        title="Theory Assessment"
        subtitle={`Theory Continuous Assessment (50 Marks) + University Examination (50 Marks) = 100 Marks Total • ${meta?.code}`}
        rightContent={
          <a
            href={universityPapers?.url}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-sm"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            University Exam Papers (Drive) ↗
          </a>
        }
      />

      {/* Official Theory Assessment Structure Cards */}
      <div className="card card-glass" style={{ marginBottom: '3rem', padding: '2rem', border: '1px solid var(--border-medium)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)', textTransform: 'uppercase', fontWeight: 700 }}>
              Evaluation Structure
            </span>
            <h3 style={{ fontSize: '1.4rem', margin: '0.2rem 0 0' }}>Theory Assessment Scheme [100 Marks]</h3>
          </div>
          <span className="badge badge-blue" style={{ fontSize: '0.85rem' }}>Total: 100 Marks</span>
        </div>

        <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '780px', lineHeight: '1.6' }}>
          Continuous internal evaluation and university examination criteria for <strong>{meta?.code || 'CEUC202'}: {meta?.name || 'Computer Organization and Architecture'}</strong>, Department of Information Technology, CSPIT, CHARUSAT.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.75rem' }}>

          {/* Card 1: Theory Continuous Assessment (50 Marks) */}
          <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <h4 style={{ margin: 0, fontSize: '1.15rem' }}>Theory Continuous Assessment</h4>
              <span className="badge badge-blue">50 Marks</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Evaluated continually throughout the semester by course faculty ({meta?.coordinator || 'Dr. Aneri Pandya'}):
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
              {components.map((comp) => (
                <div key={comp.id} style={{ padding: '0.95rem', background: '#ffffff', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem', gap: '0.5rem' }}>
                    <strong style={{ fontSize: '0.92rem' }}>{comp.name}</strong>
                    <span className={`badge ${comp.badgeType || 'badge-blue'}`} style={{ whiteSpace: 'nowrap' }}>{comp.marks} Marks</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{comp.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: University Theory Examination (50 Marks) */}
          <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <h4 style={{ margin: 0, fontSize: '1.15rem' }}>University Theory Examination</h4>
              <span className="badge badge-emerald">50 Marks</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              End-semester comprehensive written examination conducted by CHARUSAT:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
              <div style={{ padding: '1.1rem', background: '#ffffff', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <strong style={{ fontSize: '0.95rem' }}>End-Sem Written Paper</strong>
                  <span className="badge badge-emerald">50 Marks</span>
                </div>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  Comprehensive summative exam evaluating students across all Course Outcomes (CO1 to CO5): digital logic & control circuits, CPU & pipelining, performance metrics, computer arithmetic, and memory organization.
                </p>
              </div>

              <div style={{ padding: '1.1rem', background: '#ffffff', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '0.5rem' }}>
                  Examination Details
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Duration:</strong> 3 Hours</li>
                  <li><strong>Coverage:</strong> All 5 Syllabus Units (45 Lecture Hours)</li>
                  <li><strong>Format:</strong> Circuit design, RTL, pipeline hazards, arithmetic & cache numericals</li>
                  <li><strong>Passing Standard:</strong> As per CHARUSAT University Academic Regulations</li>
                </ul>
              </div>

              <div style={{ padding: '1rem', background: '#eff6ff', borderRadius: 'var(--radius-md)', border: '1px solid #bfdbfe', marginTop: 'auto' }}>
                <div style={{ fontSize: '0.86rem', color: 'var(--accent-primary)', fontWeight: 700 }}>
                  Total Theory Weightage: 50 (Internal) + 50 (End-Sem) = 100 Marks
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Official Course Assignments Section */}
      <section style={{ marginBottom: '3.5rem' }}>
        <SectionHeader
          tag="Continuous Coursework"
          title="GATE Based Assignments + Viva (10 Marks)"
          subtitle="Structured COA problem sets and circuit/numerical exercises."
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.5rem' }}>
          {assignments.map((asg) => (
            <div key={asg.id} className="card" style={{ borderLeft: '4px solid var(--accent-primary)', padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span className="badge badge-blue">{asg.number}</span>
                  <span className="badge badge-cyan">{asg.weightage}</span>
                </div>

                <h4 style={{ fontSize: '1.15rem', margin: '0 0 0.5rem', color: 'var(--text-primary)' }}>
                  {asg.title}
                </h4>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1.25rem' }}>
                  {asg.topics}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', fontSize: '0.84rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span className="badge badge-emerald">{asg.submissionStatus}</span>
                {asg.url ? (
                  <a href={asg.url} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                    Open {asg.number} ↗
                  </a>
                ) : (
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>Link will be updated</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* University Question Papers Archive */}
      <section>
        <SectionHeader
          tag="Exam Archives"
          title="Previous Year University Question Papers"
          subtitle="Review authentic past CHARUSAT end-semester examinations to familiarize yourself with the question pattern."
        />

        <div className="card card-glass" style={{ border: '1px solid var(--border-medium)', padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span className="badge badge-rose">Official Cloud Archive</span>
              <span className="badge badge-blue">Google Drive</span>
            </div>
            <h4 style={{ fontSize: '1.25rem', margin: 0, color: 'var(--text-primary)' }}>
              CHARUSAT IT Department Question Paper Repository
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: '0.4rem 0 0' }}>
              Access previous years' university examination papers for Computer Organization and Architecture.
            </p>
          </div>

          <a
            href={universityPapers?.url}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-lg"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download Papers from Drive ↗
          </a>
        </div>
      </section>
    </div>
  );
}
