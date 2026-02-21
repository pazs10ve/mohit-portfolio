import { motion } from 'framer-motion';
import { about } from '../../data/about';

export default function ContactOutput() {
    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.06 } },
    };
    const item = {
        hidden: { opacity: 0, x: -10 },
        show: { opacity: 1, x: 0 },
    };

    const links = [
        { label: 'Email', value: about.social.email, url: `mailto:${about.social.email}`, icon: '📧', color: 'var(--terminal-green)' },
        { label: 'GitHub', value: 'pazs10ve', url: about.social.github, icon: '⟩', color: 'var(--terminal-white)' },
        { label: 'LinkedIn', value: 'mohit-sharma-dmz', url: about.social.linkedin, icon: '⟩', color: 'var(--terminal-cyan)' },
        { label: 'X/Twitter', value: '@dnn_code', url: about.social.twitter, icon: '⟩', color: 'var(--terminal-gray-light)' },
    ];

    const copyEmail = () => {
        navigator.clipboard.writeText(about.social.email);
    };

    return (
        <motion.div variants={container} initial="hidden" animate="show" style={{ padding: '8px 0' }}>
            <motion.div variants={item} style={{
                color: 'var(--terminal-cyan)',
                fontSize: 'var(--font-size-base)',
                fontWeight: 600,
                marginBottom: '16px',
                textShadow: 'var(--glow-cyan)',
            }}>
                📡 Contact & Social
            </motion.div>

            <motion.div variants={item} style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '10px',
                padding: '20px',
                maxWidth: '450px',
            }}>
                {links.map((link, i) => (
                    <motion.div
                        key={link.label}
                        variants={item}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '8px 0',
                            borderBottom: i < links.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                        }}
                    >
                        <span style={{
                            color: 'var(--terminal-gray)',
                            fontSize: 'var(--font-size-sm)',
                            minWidth: '80px',
                        }}>
                            {link.label}
                        </span>
                        <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                color: link.color,
                                fontSize: 'var(--font-size-sm)',
                                textDecoration: 'none',
                                transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={e => {
                                (e.target as HTMLElement).style.textShadow = `0 0 8px ${link.color}44`;
                            }}
                            onMouseLeave={e => {
                                (e.target as HTMLElement).style.textShadow = 'none';
                            }}
                        >
                            {link.value}
                        </a>
                        {link.label === 'Email' && (
                            <button
                                onClick={copyEmail}
                                style={{
                                    background: 'transparent',
                                    border: '1px solid var(--border-glass)',
                                    color: 'var(--terminal-gray)',
                                    fontSize: 'var(--font-size-xs)',
                                    padding: '2px 8px',
                                    borderRadius: '3px',
                                    cursor: 'pointer',
                                    fontFamily: 'var(--font-mono)',
                                    transition: 'all 0.2s ease',
                                }}
                                onMouseEnter={e => {
                                    (e.target as HTMLElement).style.borderColor = 'var(--terminal-green)';
                                    (e.target as HTMLElement).style.color = 'var(--terminal-green)';
                                }}
                                onMouseLeave={e => {
                                    (e.target as HTMLElement).style.borderColor = 'var(--border-glass)';
                                    (e.target as HTMLElement).style.color = 'var(--terminal-gray)';
                                }}
                            >
                                copy
                            </button>
                        )}
                    </motion.div>
                ))}
            </motion.div>

            <motion.div variants={item} style={{
                marginTop: '16px',
                color: 'var(--terminal-gray-light)',
                fontSize: 'var(--font-size-sm)',
                lineHeight: 1.6,
            }}>
                <span style={{ color: 'var(--terminal-green)' }}>→</span> Open to research collaborations, freelance projects, and interesting conversations.
            </motion.div>
        </motion.div>
    );
}
