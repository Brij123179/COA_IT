import React from 'react';

export default function Footer({ meta, setActivePage }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Col 1: Brand & Course Info */}
          <div className="footer-col footer-brand">
            <div style={{ marginBottom: '0.85rem' }}>
              <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{meta?.shortCode || 'ITUC202 - COA'}</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', maxWidth: '340px' }}>
              {meta?.name || 'Computer Organization and Architecture'}<br />
              Department of Information Technology, CSPIT, CHARUSAT.
            </p>
            <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="badge badge-blue">{meta?.semester || 'Semester IV'}</span>
              <span className="badge badge-emerald">{meta?.credits || '3.0 Credits'}</span>
              <span className="badge badge-purple">45 Teaching Hours</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="footer-col">
            <h4>Quick Navigation</h4>
            <ul className="footer-links">
              <li><button onClick={() => { setActivePage('home'); window.scrollTo({top: 0, behavior: 'smooth'}); }}>Home</button></li>
              <li><button onClick={() => { setActivePage('syllabus'); window.scrollTo({top: 0, behavior: 'smooth'}); }}>Syllabus</button></li>
              <li><button onClick={() => { setActivePage('lessons'); window.scrollTo({top: 0, behavior: 'smooth'}); }}>Lesson Planning</button></li>
              <li><button onClick={() => { setActivePage('theory'); window.scrollTo({top: 0, behavior: 'smooth'}); }}>Theory Assessment</button></li>
              <li><button onClick={() => { setActivePage('materials'); window.scrollTo({top: 0, behavior: 'smooth'}); }}>Material & Resources</button></li>
            </ul>
          </div>

          {/* Col 3: Academic Resources & Cloud Drives */}
          <div className="footer-col">
            <h4>Course Resources</h4>
            <ul className="footer-links">
              <li>
                <a href={meta?.syllabusPdfUrl} target="_blank" rel="noreferrer">
                  Official Syllabus Document ↗
                </a>
              </li>
              <li>
                <a href={meta?.presentationsDriveUrl} target="_blank" rel="noreferrer">
                  Lecture PPTs (Drive) ↗
                </a>
              </li>
              <li>
                <a href={meta?.questionBankUrl} target="_blank" rel="noreferrer">
                  Question Bank (Drive) ↗
                </a>
              </li>
              <li>
                <a href={meta?.logisimSimulationsUrl} target="_blank" rel="noreferrer">
                  Logisim Simulations (Drive) ↗
                </a>
              </li>
              <li>
                <a href={meta?.worksheetsUrl} target="_blank" rel="noreferrer">
                  Worksheets (Drive) ↗
                </a>
              </li>
              <li>
                <a href={meta?.universityPapersUrl} target="_blank" rel="noreferrer">
                  Previous Year University Papers ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Course Faculty */}
          <div className="footer-col">
            <h4>Course Faculty</h4>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: '0.8rem', lineHeight: 1.6 }}>
              <div style={{ color: 'var(--accent-primary)', fontWeight: 700 }}>
                Dr. Aneri Pandya <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>(Assistant Professor)</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>
                <a href={`mailto:${meta?.contactEmail || 'aneripandya.it@charusat.ac.in'}`} style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>
                  {meta?.contactEmail || 'aneripandya.it@charusat.ac.in'}
                </a>
              </div>
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
              Chandubhai S. Patel Institute of Technology (CSPIT)<br />
              CHARUSAT Campus, Changa - 388421
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div>
            © {currentYear} Department of Information Technology, CSPIT, CHARUSAT. All Rights Reserved.
          </div>
          <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.82rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
            <span>ITUC202 - COA Course Portal</span>
            <span>Charotar University of Science and Technology</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
