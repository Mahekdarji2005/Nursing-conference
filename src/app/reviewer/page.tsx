import React from 'react';
import PageFrame from '@/components/PageFrame';

interface ReviewerMember {
  sNo: number;
  name: string;
  designation: string;
  institution: string;
}

const REVIEW_COMMITTEE: ReviewerMember[] = [
  {
    sNo: 1,
    name: 'Dr. Seeta Devi Penta (Chair)',
    designation: 'Dean, Faculty of Nursing and Principal',
    institution: 'Parul Institute of Nursing, Parul University, Vadodara, Gujarat, India',
  },
  {
    sNo: 2,
    name: 'Dr. Kiran R. Amin',
    designation: 'Deputy Pro Vice-Chancellor and Executive Dean, Faculty of Engineering and Technology',
    institution: 'Ganpat University, Mehsana, Gujarat, India',
  },
  {
    sNo: 3,
    name: 'Prof. (Dr.) Harmeet Kaur Kang',
    designation: 'Director, Chitkara School of Health Sciences',
    institution: 'Chitkara University, Punjab, India',
  },
  {
    sNo: 4,
    name: 'Dr. Anita Prakashan',
    designation: 'Dean and Principal, Faculty of Nursing',
    institution: 'Sumandeep Nursing College, Sumandeep Vidyapeeth, Vadodara, Gujarat, India',
  },
  {
    sNo: 5,
    name: 'Dr. Jurgita Kazlauskienė',
    designation: 'Vice-Dean, Faculty of Health Care',
    institution: 'Vilnius University of Applied Sciences (VIKO), Vilnius, Lithuania',
  },
  {
    sNo: 6,
    name: 'Dr. Sukhpal Kaur',
    designation: 'Professor cum Principal',
    institution: 'National Institute of Nursing Education (NINE), PGIMER, Chandigarh, India',
  },
  {
    sNo: 7,
    name: 'Dr. Dipali Dumbre',
    designation: 'Professor cum Principal, Department of Medical-Surgical Nursing',
    institution: "Marathwada Mitra Mandal's College of Nursing, Maharashtra University of Health Sciences, Pune, Maharashtra, India",
  },
  {
    sNo: 8,
    name: 'Dr. Supriya Chinchpure',
    designation: 'Principal',
    institution: 'Dr. Hedgewar College of Nursing, Chhatrapati Sambhajinagar, Maharashtra, India',
  },
  {
    sNo: 9,
    name: 'Dr. P. M. Prathiba',
    designation: 'Principal I/c, Department of Medical-Surgical Nursing',
    institution: 'ESIC College of Nursing, Gulbarga (Kalaburagi), Karnataka, India',
  },
  {
    sNo: 10,
    name: 'Dr. Gorakh G. Mandrupkar',
    designation: 'Director, Mandrupkar Clinic, IVF and Research Centre for Reproductive Medicine; Vice President, Gestosis India Association',
    institution: 'Ishwarpur, Maharashtra, India',
  },
  {
    sNo: 11,
    name: 'Dr. Abhay Pattan',
    designation: 'Professor and Head, Department of Community Health Nursing',
    institution: 'Parul Institute of Nursing, Parul University, Vadodara, Gujarat, India',
  },
  {
    sNo: 12,
    name: 'Dr. Sheela Durai',
    designation: 'Head, Department of Medical-Surgical Nursing',
    institution: 'College of Nursing, Christian Medical College, Vellore, Tamil Nadu, India',
  },
  {
    sNo: 13,
    name: 'Dr. Rohina Francis',
    designation: 'Professor, Department of Obstetrics and Gynaecological Nursing',
    institution: 'Parul Institute of Nursing, Parul University, Vadodara, Gujarat, India',
  },
  {
    sNo: 14,
    name: 'Dr. Harikrishnan R.',
    designation: 'Professor',
    institution: 'Symbiosis Institute of Technology, Pune Campus, Symbiosis International (Deemed University), Pune, Maharashtra, India',
  },
  {
    sNo: 15,
    name: 'Dr. Shilpa Bade-Gite',
    designation: 'Professor, Computer Science',
    institution: 'University of York, Mumbai, Maharashtra, India',
  },
  {
    sNo: 16,
    name: 'Dr. Judie Arulappan',
    designation: 'Associate Professor and Director, Nursing Laboratory and Simulation Unit; Certified Healthcare Simulation Educator (CHSE–SSH, USA)',
    institution: 'Sultan Qaboos University, Muscat, Sultanate of Oman',
  },
  {
    sNo: 17,
    name: 'Dr. Gerald Amandu',
    designation: 'Associate Professor, Leadership, Management and Entrepreneurship',
    institution: 'Sultan Qaboos University, Muscat, Sultanate of Oman',
  },
  {
    sNo: 18,
    name: 'Dr. Swapnil Rahane',
    designation: 'Associate Professor, Department of Medical-Surgical Nursing; Ph.D. Coordinator',
    institution: 'Parul Institute of Nursing, Parul University, Vadodara, Gujarat, India',
  },
  {
    sNo: 19,
    name: 'Dr. Roma Patel',
    designation: 'Associate Professor, Department of Child Health Nursing',
    institution: 'Parul Institute of Nursing, Parul University, Vadodara, Gujarat, India',
  },
  {
    sNo: 20,
    name: 'Dr. Lily Podder',
    designation: 'Associate Professor, Department of Obstetrics and Gynaecological Nursing',
    institution: 'College of Nursing, All India Institute of Medical Sciences (AIIMS), Bhopal, Madhya Pradesh, India',
  },
  {
    sNo: 21,
    name: 'Prof. (Dr.) Ketki Pathak',
    designation: 'Associate Professor, Department of Electronics and Communication Engineering',
    institution: 'Sarvajanik College of Engineering and Technology, Surat, Gujarat, India',
  },
  {
    sNo: 22,
    name: 'Venkateswarlu Gonuguntla',
    designation: 'Associate Professor and Research Faculty, Quantum AI School for Advanced Research',
    institution: 'Alliance University, Bengaluru, Karnataka, India',
  },
  {
    sNo: 23,
    name: 'Dr. Vithoba Narayan Mhalkar',
    designation: 'Associate Professor',
    institution: 'Institute of Psychiatry and Human Behaviour, Bambolim, Goa, India',
  },
  {
    sNo: 24,
    name: 'Dr. Rupali Gangarde',
    designation: 'Senior Assistant Professor, Department of Computer Engineering',
    institution: 'MIT Academy of Engineering, Alandi, Pune, Maharashtra, India',
  },
  {
    sNo: 25,
    name: 'Dr. Suchismita Bhowmik',
    designation: 'Assistant Professor',
    institution: 'Manikaka Topawala Institute of Nursing (MTIN), Charotar University of Science and Technology (CHARUSAT), Changa, Gujarat, India',
  },
  {
    sNo: 26,
    name: 'Dr. Jayshree Pande',
    designation: 'Assistant Professor, Department of Electronics and Telecommunication Engineering',
    institution: 'Symbiosis Institute of Technology (SIT), Symbiosis International (Deemed University), Pune, Maharashtra, India',
  },
  {
    sNo: 27,
    name: 'Dr. Sachin R. Gaikwad',
    designation: 'Assistant Professor',
    institution: 'Symbiosis Institute of Technology (SIT), Symbiosis International (Deemed University), Pune, Maharashtra, India',
  },
  {
    sNo: 28,
    name: 'Dr. Ramji Gupta',
    designation: 'Assistant Professor and R&D Member',
    institution: 'Parul Institute of Engineering and Technology (PIET), Parul University, Vadodara, Gujarat, India',
  },
  {
    sNo: 29,
    name: 'Ms. Viktorija Kielė',
    designation: 'Lecturer, Faculty of Health Care',
    institution: 'Vilniaus Kolegija (VIKO), Higher Education Institution, Vilnius, Lithuania',
  },
  {
    sNo: 30,
    name: 'Ms. Joyce Robert Mathivanan',
    designation: 'Tutor, Department of Obstetrics and Gynaecological Nursing',
    institution: 'Symbiosis College of Nursing, Pune, Maharashtra, India',
  },
];

export default function ReviewerPage() {
  return (
    <PageFrame>
      <div className="content-container" style={{ paddingBottom: '5rem', paddingTop: '1.5rem' }}>
        <div className="section-headline-group" style={{ marginBottom: '2.5rem' }}>
          <span className="section-eyebrow">
            4th CRITICONN 2027 &ndash; International Conference on Smart Nursing and Healthcare Innovation
          </span>
          <h1 className="section-title">Scientific / Review Committee</h1>
          <p className="section-subtitle">
            18&ndash;19 February 2027 &middot; Parul Institute of Nursing, Faculty of Nursing, Parul University, Vadodara, Gujarat, India
          </p>
        </div>

        {/* Double-Blind Review Policy */}
        <section
          className="theme-card"
          style={{
            background: 'var(--canvas-cream)',
            border: '1.5px solid var(--border-subtle)',
            borderRadius: '20px',
            padding: '1.6rem 2rem',
            marginBottom: '2.5rem',
          }}
        >
          <p
            style={{
              fontSize: '0.96rem',
              color: 'var(--teal-900)',
              lineHeight: '1.7',
              margin: 0,
              fontWeight: '500',
            }}
          >
            All full papers submitted to CRITICONN 2027 are reviewed double-blind by at least two members of the Scientific / Review Committee. Reviewers do not review papers from their own institution or papers they have co-authored.
          </p>
        </section>

        {/* Desktop & Tablet Table View */}
        <section className="reviewer-table-wrap" aria-label="Scientific / Review Committee Members">
          <table className="reviewer-table">
            <thead>
              <tr>
                <th scope="col">S. No.</th>
                <th scope="col">Name</th>
                <th scope="col">Designation / Department</th>
                <th scope="col">Institution</th>
              </tr>
            </thead>
            <tbody>
              {REVIEW_COMMITTEE.map((member) => (
                <tr key={member.sNo}>
                  <td>{member.sNo}</td>
                  <td className="reviewer-name-cell">{member.name}</td>
                  <td>{member.designation}</td>
                  <td>{member.institution}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Mobile Responsive Card View */}
        <section className="reviewer-mobile-list" aria-label="Scientific / Review Committee Members (Mobile)">
          {REVIEW_COMMITTEE.map((member) => (
            <article key={member.sNo} className="reviewer-mobile-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
                <span
                  style={{
                    background: 'var(--teal-900)',
                    color: '#FFFFFF',
                    fontSize: '0.75rem',
                    fontWeight: '800',
                    padding: '0.2rem 0.55rem',
                    borderRadius: '9999px',
                    flexShrink: 0,
                  }}
                >
                  #{member.sNo}
                </span>
                <h2 style={{ fontSize: '1.02rem', color: 'var(--teal-900)', margin: 0, fontWeight: '700' }}>
                  {member.name}
                </h2>
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-body)', lineHeight: '1.55', marginBottom: '0.45rem' }}>
                <strong style={{ color: 'var(--teal-800)' }}>Designation / Department:</strong>{' '}
                {member.designation}
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: '1.55' }}>
                <strong style={{ color: 'var(--teal-800)' }}>Institution:</strong>{' '}
                {member.institution}
              </div>
            </article>
          ))}
        </section>
      </div>
    </PageFrame>
  );
}
