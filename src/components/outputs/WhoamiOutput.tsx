import { motion } from 'framer-motion';
import { about } from '../../data/about';

export default function WhoamiOutput() {
    const asciiArt = `
 ███╗   ███╗ ██████╗ ██╗  ██╗██╗████████╗
 ████╗ ████║██╔═══██╗██║  ██║██║╚══██╔══╝
 ██╔████╔██║██║   ██║███████║██║   ██║   
 ██║╚██╔╝██║██║   ██║██╔══██║██║   ██║   
 ██║ ╚═╝ ██║╚██████╔╝██║  ██║██║   ██║   
 ╚═╝     ╚═╝ ╚═════╝ ╚═╝  ╚═╝╚═╝   ╚═╝   
  `.trim();

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.05 },
        },
    };

    const item = {
        hidden: { opacity: 0, x: -10 },
        show: { opacity: 1, x: 0 },
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            style={{ padding: '8px 0' }}
        >
            <motion.pre
                variants={item}
                style={{
                    color: 'var(--terminal-green)',
                    fontSize: 'var(--font-size-xs)',
                    lineHeight: 1.2,
                    textShadow: 'var(--glow-green)',
                    marginBottom: '16px',
                    overflowX: 'auto',
                }}
            >
                {asciiArt}
            </motion.pre>

            <motion.div variants={item} style={{
                color: 'var(--terminal-cyan)',
                fontSize: 'var(--font-size-lg)',
                fontWeight: 600,
                textShadow: 'var(--glow-cyan)',
                marginBottom: '4px',
            }}>
                {about.name}
                <span style={{
                    color: 'var(--terminal-gray)',
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 400,
                    marginLeft: '12px',
                }}>
                    @{about.handle}
                </span>
            </motion.div>

            <motion.div variants={item} style={{
                color: 'var(--terminal-amber)',
                fontSize: 'var(--font-size-base)',
                marginBottom: '16px',
                textShadow: 'var(--glow-amber)',
            }}>
                {about.tagline}
            </motion.div>

            <motion.div variants={item} style={{
                color: 'var(--terminal-gray-light)',
                fontSize: 'var(--font-size-sm)',
                marginBottom: '4px',
            }}>
                📍 {about.location}
            </motion.div>

            <motion.div variants={item} style={{
                color: 'var(--terminal-gray-light)',
                fontSize: 'var(--font-size-sm)',
                marginBottom: '16px',
            }}>
                🎓 {about.university}
            </motion.div>

            {about.bio.map((paragraph, i) => (
                <motion.p
                    key={i}
                    variants={item}
                    style={{
                        color: 'var(--terminal-white)',
                        fontSize: 'var(--font-size-sm)',
                        lineHeight: 1.7,
                        marginBottom: '10px',
                        maxWidth: '700px',
                    }}
                >
                    {paragraph}
                </motion.p>
            ))}

            <motion.div variants={item} style={{
                display: 'flex',
                gap: '20px',
                marginTop: '16px',
                flexWrap: 'wrap',
            }}>
                {Object.entries(about.social).map(([key, url]) => (
                    <a
                        key={key}
                        href={key === 'email' ? `mailto:${url}` : url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            color: 'var(--terminal-cyan)',
                            fontSize: 'var(--font-size-sm)',
                            textDecoration: 'none',
                            border: '1px solid rgba(0, 229, 255, 0.2)',
                            padding: '4px 12px',
                            borderRadius: '4px',
                            transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={e => {
                            (e.target as HTMLElement).style.background = 'rgba(0, 229, 255, 0.1)';
                            (e.target as HTMLElement).style.borderColor = 'rgba(0, 229, 255, 0.5)';
                        }}
                        onMouseLeave={e => {
                            (e.target as HTMLElement).style.background = 'transparent';
                            (e.target as HTMLElement).style.borderColor = 'rgba(0, 229, 255, 0.2)';
                        }}
                    >
                        {key === 'github' ? '⟩ GitHub' : key === 'linkedin' ? '⟩ LinkedIn' : key === 'twitter' ? '⟩ X/Twitter' : '⟩ Email'}
                    </a>
                ))}
            </motion.div>

            <motion.div variants={item} style={{
                marginTop: '16px',
                fontSize: 'var(--font-size-xs)',
                color: 'var(--terminal-gray)',
            }}>
                💡 Try: <span style={{ color: 'var(--terminal-green)' }}>ls projects/</span> to explore my work,
                or <span style={{ color: 'var(--terminal-green)' }}>skills --matrix</span> to see my tech stack
            </motion.div>
        </motion.div>
    );
}
