import { motion } from 'framer-motion';
import DecryptedText from '../components/DecryptedText';

const SKILLS = [
  { category: 'CROSS_PLATFORM', items: ['Flutter / Dart', 'Android SDK', 'Material Design', 'Mobile Architecture', 'Multi-platform UI'] },
  { category: 'WEB_TECHNOLOGIES', items: ['TypeScript', 'React', 'HTML / CSS', 'XSLT', 'Web Apps'] },
  { category: 'SYSTEM_SCRIPTS', items: ['Python', 'OpenCV', 'Niri / Noctalia', 'Linux Customization', 'Shell'] },
  { category: 'DEVELOPMENT', items: ['Git', 'Vite', 'Neovim', 'Task Automation', 'UI/UX Design'] },
];

export const Skills = () => {
  return (
    <section className="technical-grid" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '80px', paddingTop: '64px' }}>
      <div style={{ gridColumn: '1 / span 12', marginBottom: '24px' }}>
        <span className="eyebrow-badge mono">01 // TECHNICAL CAPABILITIES</span>
      </div>
      
      {SKILLS.map((group, idx) => (
        <div key={group.category} className="grid-span-3 tablet-span-6 mobile-span-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="double-bezel-shell"
            style={{ height: '100%' }}
          >
            <div className="double-bezel-core" style={{ padding: '20px 18px', display: 'flex', flexDirection: 'column' }}>
              <div 
                className="mono" 
                style={{ 
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 10px',
                  borderRadius: '100px',
                  background: 'var(--accent-muted)',
                  border: '1px solid var(--border-strong)',
                  marginBottom: '16px', 
                  fontSize: '10px', 
                  fontWeight: 700,
                  color: 'var(--accent)',
                  width: 'fit-content'
                }}
              >
                <DecryptedText 
                  text={group.category} 
                  animateOn="view" 
                  speed={40} 
                />
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', margin: 0, padding: 0 }}>
                {group.items.map((skill) => (
                  <motion.li 
                    key={skill} 
                    whileHover={{ x: 4 }}
                    className="mono cursor-target" 
                    style={{ 
                      fontSize: '12px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px', 
                      cursor: 'default',
                      padding: '6px 10px',
                      borderRadius: '8px',
                      background: 'color-mix(in srgb, var(--bg-primary) 60%, transparent)',
                      border: '1px solid var(--border-subtle)',
                      transition: 'all 0.18s ease'
                    }}
                  >
                    <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent)' }}></span>
                    <span style={{ color: 'var(--text-primary)' }}>{skill}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      ))}
    </section>
  );
};
