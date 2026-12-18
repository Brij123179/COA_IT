import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';

export default function MaterialsPage({ data }) {
  const { materialsData = {}, meta } = data;
  const {
    simulationTools = [],
    youtubePlaylists = [],
    textbooks = [],
    referenceBooks = [],
    onlineCourseMaterials = []
  } = materialsData;

  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'drives' | 'tools' | 'courses' | 'videos' | 'books'

  // Cloud Repositories & Drives (Exact COA Google Drive links)
  const officialDrives = [
    {
      id: 'drive-ppts',
      title: 'Lecture PPTs',
      description: 'PowerPoint presentations, RTL block diagrams, CPU pipeline slides, and memory organization decks covering all 5 units.',
      category: 'Lecture Notes',
      badge: 'Official Google Drive',
      badgeType: 'badge-purple',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      ),
      url: materialsData.presentationsDriveUrl || meta?.presentationsDriveUrl
    },
    {
      id: 'drive-qbank',
      title: 'Question Bank',
      description: 'Unit-wise practice questions, numerical problems on performance, arithmetic, cache mapping, and GATE-style problems.',
      category: 'Practice & Prep',
      badge: 'Official Google Drive',
      badgeType: 'badge-cyan',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
          <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
      ),
      url: materialsData.questionBankUrl || meta?.questionBankUrl
    },
    {
      id: 'drive-logisim',
      title: 'Logisim Simulations',
      description: 'Digital circuit simulation files (.circ) for arithmetic circuits, logic circuits, shift units, ALSU, common bus, and control logic.',
      category: 'Simulations',
      badge: 'Official Google Drive',
      badgeType: 'badge-blue',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="4" y="4" width="16" height="16" rx="2"></rect>
          <rect x="9" y="9" width="6" height="6"></rect>
          <line x1="9" y1="1" x2="9" y2="4"></line>
          <line x1="15" y1="1" x2="15" y2="4"></line>
          <line x1="9" y1="20" x2="9" y2="23"></line>
          <line x1="15" y1="20" x2="15" y2="23"></line>
        </svg>
      ),
      url: materialsData.logisimSimulationsUrl || meta?.logisimSimulationsUrl
    },
    {
      id: 'drive-worksheets',
      title: 'Worksheets',
      description: 'Classroom active-learning worksheets covering instruction decoding, control-signal sequencing, stack traces, and pipeline hazards.',
      category: 'Active Learning',
      badge: 'Official Google Drive',
      badgeType: 'badge-emerald',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
        </svg>
      ),
      url: materialsData.worksheetsUrl || meta?.worksheetsUrl
    },
    {
      id: 'drive-papers',
      title: 'Previous Year University Papers',
      description: 'Official CHARUSAT end-semester university examination question papers for Computer Organization and Architecture.',
      category: 'Exam Papers',
      badge: 'Past Papers Drive',
      badgeType: 'badge-rose',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
        </svg>
      ),
      url: meta?.universityPapersUrl
    },
    {
      id: 'drive-syl',
      title: 'Official Syllabus Document (PDF)',
      description: 'Official curriculum document approved by CHARUSAT Academic Council with detailed unit hours, weightage, and CO-PO matrix.',
      category: 'Official Syllabus',
      badge: 'Approved Document',
      badgeType: 'badge-blue',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
      ),
      url: meta?.syllabusPdfUrl
    }
  ];

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      <SectionHeader
        tag="Academic Repositories"
        title="Material & Official Documents"
        subtitle={`Official cloud repositories, simulation tools, lecture PPTs, worksheets, and curated playlists for ${meta?.code || 'CEUC202'}: ${meta?.name}.`}
        rightContent={
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a
              href={materialsData.presentationsDriveUrl || meta?.presentationsDriveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm"
            >
              PPTs Drive ↗
            </a>
            <a
              href={materialsData.logisimSimulationsUrl || meta?.logisimSimulationsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm"
            >
              Logisim Folder ↗
            </a>
          </div>
        }
      />

      {/* Filter Tabs */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2.5rem' }}>
        <div className="tabs-container" style={{ flexWrap: 'wrap' }}>
          <button
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Resources
          </button>
          <button
            className={`tab-btn ${activeTab === 'drives' ? 'active' : ''}`}
            onClick={() => setActiveTab('drives')}
          >
            Cloud Drives ({officialDrives.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'tools' ? 'active' : ''}`}
            onClick={() => setActiveTab('tools')}
          >
            Simulation Tools ({simulationTools.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`}
            onClick={() => setActiveTab('courses')}
          >
            Online Courses ({onlineCourseMaterials.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'videos' ? 'active' : ''}`}
            onClick={() => setActiveTab('videos')}
          >
            YouTube Playlists ({youtubePlaylists.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'books' ? 'active' : ''}`}
            onClick={() => setActiveTab('books')}
          >
            Textbooks & References
          </button>
        </div>
      </div>

      {/* 1. Official Cloud Folders & Repositories Section */}
      {(activeTab === 'all' || activeTab === 'drives') && (
        <section style={{ marginBottom: '4rem' }}>
          <SectionHeader
            tag="Direct Google Drive Repositories"
            title="Official Course Folders & Document Repositories"
            subtitle="Direct access to PPTs, Question Bank, Logisim Simulations, Worksheets, Syllabus, and Previous Year Question Papers."
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
            {officialDrives.map((d) => (
              <a
                key={d.id}
                href={d.url}
                target="_blank"
                rel="noreferrer"
                className="card card-hover"
                style={{
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '1.75rem',
                  borderTop: '3px solid var(--accent-primary)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(37, 99, 235, 0.1)',
                      color: 'var(--accent-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {d.icon}
                    </div>
                    <span className={`badge ${d.badgeType}`} style={{ fontSize: '0.72rem' }}>
                      {d.badge}
                    </span>
                  </div>

                  <h4 style={{ fontSize: '1.1rem', margin: '0 0 0.5rem', color: 'var(--text-primary)', lineHeight: '1.35' }}>
                    {d.title}
                  </h4>

                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: '1.55', margin: 0 }}>
                    {d.description}
                  </p>
                </div>

                <div style={{ marginTop: '1.5rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--accent-primary)', fontWeight: 700 }}>
                    Open Drive Folder ↗
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {d.category}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 2. Simulation Tools Section */}
      {(activeTab === 'all' || activeTab === 'tools') && (
        <section style={{ marginBottom: '4rem' }}>
          <SectionHeader
            tag="Interactive Simulators"
            title="Simulation Tools"
            subtitle="Essential hardware design and assembly simulation tools recommended for COA."
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
            {simulationTools.map((tool) => (
              <div key={tool.id} className="card" style={{ borderLeft: '4px solid var(--accent-primary)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '1.5rem' }}>
                <div>
                  <span className="badge badge-cyan" style={{ marginBottom: '0.65rem', display: 'inline-block' }}>{tool.badge}</span>
                  <h4 style={{ fontSize: '1.1rem', margin: '0 0 0.45rem', color: 'var(--text-primary)' }}>
                    {tool.title}
                  </h4>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.55', marginBottom: '1.25rem' }}>
                    {tool.description}
                  </p>
                </div>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                  style={{ width: 'fit-content' }}
                >
                  Open {tool.title.split(' ')[0]} ↗
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Online MOOCs & Courseware Section */}
      {(activeTab === 'all' || activeTab === 'courses') && (
        <section style={{ marginBottom: '4rem' }}>
          <SectionHeader
            tag="Digital Courseware & Websites"
            title="Online Courses & Reference Websites"
            subtitle="Curated self-learning MOOCs, MIT OpenCourseWare, NPTEL courses, and reference websites."
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
            {onlineCourseMaterials.map((mat) => (
              <div key={mat.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '1.5rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                    <span className="badge badge-blue">{mat.badge}</span>
                  </div>
                  <h4 style={{ fontSize: '1.05rem', margin: '0 0 0.4rem', color: 'var(--text-primary)' }}>
                    {mat.title}
                  </h4>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1.25rem' }}>
                    {mat.description}
                  </p>
                </div>

                <a
                  href={mat.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Open Resource Link ↗
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. YouTube Video Playlists */}
      {(activeTab === 'all' || activeTab === 'videos') && (
        <section style={{ marginBottom: '4rem' }}>
          <SectionHeader
            tag="Video Lectures"
            title="Good Reference Links & YouTube Playlists"
            subtitle="Curated video lecture series from Neso Academy, Gate Smashers, Sanchit Jain, and Ben Eater."
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {youtubePlaylists.map((pl, idx) => (
              <div key={pl.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.25rem', padding: '1.5rem' }}>
                <div style={{ maxWidth: '780px' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                    <span className="badge badge-rose">YouTube Playlist</span>
                    <span className="badge badge-cyan">{pl.badge}</span>
                  </div>
                  <h4 style={{ fontSize: '1.15rem', margin: '0 0 0.35rem', color: 'var(--text-primary)' }}>
                    Playlist {idx + 1}: {pl.title}
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.6' }}>
                    {pl.topics}
                  </p>
                </div>

                <a
                  href={pl.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                  style={{ whiteSpace: 'nowrap' }}
                >
                  Watch on YouTube ↗
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Textbooks & Reference Literature */}
      {(activeTab === 'all' || activeTab === 'books') && (
        <section>
          <SectionHeader
            tag="Academic Bibliography"
            title="Textbooks & Reference Books"
            subtitle="Official literature prescribed by CHARUSAT Academic Council for CEUC202."
          />

          <div className="card card-glass" style={{ border: '1px solid var(--border-medium)', padding: '2rem' }}>
            {/* Textbooks */}
            <div style={{ marginBottom: '2.5rem' }}>
              <span className="badge badge-blue" style={{ fontSize: '0.85rem', marginBottom: '1.25rem', display: 'inline-block' }}>
                ❖ Prescribed Text Books:
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', paddingLeft: '0.5rem' }}>
                {textbooks.map((tb, idx) => (
                  <div key={tb.id} style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.25rem' }}>
                    <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {idx + 1}. {tb.title}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Author(s): <strong>{tb.authors}</strong> • {tb.edition} • {tb.publisher}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reference Books */}
            <div>
              <span className="badge badge-emerald" style={{ fontSize: '0.85rem', marginBottom: '1.25rem', display: 'inline-block' }}>
                ❖ Prescribed Reference Books:
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', paddingLeft: '0.5rem' }}>
                {referenceBooks.map((rb, idx) => (
                  <div key={rb.id} style={{ borderBottom: idx < referenceBooks.length - 1 ? '1px solid var(--border-subtle)' : 'none', paddingBottom: '1.25rem' }}>
                    <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {idx + 1}. {rb.title}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Author(s): <strong>{rb.authors}</strong> • {rb.edition} • {rb.publisher}
                    </div>
                    {rb.description && (
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                        Focus: {rb.description}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
