import { motion } from 'framer-motion';
import DecryptedText from '../components/DecryptedText';

const LEARNING_JOURNEY = [
  {
    category: 'CURRENT_EXPLORATION',
    role: 'Independent Developer',
    period: '2024 - PRESENT',
    description: 'Developing seiko and other open-source projects while diving deep into Flutter, Dart, and system-level customization.',
    highlights: ['Multi-platform media delivery', 'Personal desktop configuration']
  },
  {
    category: 'WEB_FOUNDATIONS',
    role: 'Frontend Projects',
    period: '2023 - 2024',
    description: 'Building tools like chrono-zen to master TypeScript and modern web development patterns.',
    highlights: ['Type-safe productivity tools', 'Interactive UI experiments']
  },
  {
    category: 'HARDWARE_&_MAKER',
    role: 'Electronics & Robotics Tinkering',
    period: '2021 - 2023',
    description: 'Tore open every toy and gadget brought home to see how the motors and circuit boards worked inside. Evolved into building functional DIY electronics, custom sensors, and hands-on robotics projects.',
    highlights: ['Toy teardowns & circuit reverse-engineering', 'DIY electronics & custom robotics']
  },
  {
    category: 'SYSTEM_GENESIS',
    role: 'Linux Shell & Networks Genesis',
    period: '2019 - 2021 (AGE 11)',
    description: 'First introduced to computers, networks, and the command line at age 11. Bootstrapped full Linux shell environments on Android using Termux and Kali NetHunter, sparking an obsession with low-level systems.',
    highlights: ['Termux & Kali NetHunter on Android', 'Network fundamentals & CLI exploration']
  }
];

export const Experience = () => {
  return (
    <section className="technical-grid" style={{ paddingBottom: '80px', paddingTop: '64px', borderBottom: '1px solid var(--border-subtle)' }}>
      <div style={{ gridColumn: '1 / span 12', marginBottom: '24px' }}>
        <span className="eyebrow-badge mono">03 // EVOLUTION & TIMELINE</span>
      </div>

      <div style={{ gridColumn: '1 / span 12', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {LEARNING_JOURNEY.map((item, idx) => (
          <motion.div
            key={item.category}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            transition={{ delay: idx * 0.1, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            viewport={{ once: true }}
            className="double-bezel-shell"
          >
            <div className="double-bezel-core" style={{ padding: '28px 24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '20px', alignItems: 'flex-start' }}>
                <div className="mono grid-span-3 tablet-span-12" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '0.04em' }}>
                    {item.period}
                  </span>
                  <span className="eyebrow-badge" style={{ fontSize: '9px', width: 'fit-content', padding: '2px 8px' }}>
                    #{item.category}
                  </span>
                </div>
                <div className="grid-span-6 tablet-span-12">
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '8px', letterSpacing: '-0.02em' }}>
                    <DecryptedText 
                      text={item.role}
                      animateOn="view"
                      speed={40}
                      className="revealed"
                      encryptedClassName="encrypted"
                    />
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                    {item.description}
                  </p>
                </div>
                <div className="grid-span-3 tablet-span-12">
                  <div className="mono" style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Milestones
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', margin: 0, padding: 0 }}>
                    {item.highlights.map(h => (
                      <li key={h} className="mono" style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>»</span> {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
