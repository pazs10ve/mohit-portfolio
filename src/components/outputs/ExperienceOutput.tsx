import { motion } from 'framer-motion';
import { experiences, achievements } from '../../data/experience';

export default function ExperienceOutput() {
    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.08 } },
    };
    const item = {
        hidden: { opacity: 0, x: -15 },
        show: { opacity: 1, x: 0 },
    };

    const typeColors: Record<string, string> = {
        research: 'var(--terminal-cyan)',
        work: 'var(--terminal-green)',
        education: 'var(--terminal-amber)',
        leadership: 'var(--terminal-magenta)',
    };

    const typeLabels: Record<string, string> = {
        research: 'RESEARCH',
        work: 'WORK',
        education: 'EDUCATION',
        leadership: 'LEADERSHIP',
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
                📄 experience.md
            </motion.div>

            {experiences.map((exp) => (
                <motion.div
                    key={exp.id}
                    variants={item}
                    style={{
                        position: 'relative',
                        paddingLeft: '24px',
                        marginBottom: '20px',
                        borderLeft: `2px solid ${typeColors[exp.type]}33`,
                    }}
                >
                    {/* Timeline dot */}
                    <div style={{
                        position: 'absolute',
                        left: '-5px',
                        top: '4px',
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: typeColors[exp.type],
                        boxShadow: `0 0 8px ${typeColors[exp.type]}`,
                    }} />

                    {/* Header */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        marginBottom: '4px',
                        flexWrap: 'wrap',
                    }}>
                        <span style={{
                            fontSize: 'var(--font-size-xs)',
                            color: typeColors[exp.type],
                            background: `${typeColors[exp.type]}12`,
                            padding: '1px 8px',
                            borderRadius: '3px',
                            border: `1px solid ${typeColors[exp.type]}33`,
                            fontWeight: 600,
                        }}>
                            {typeLabels[exp.type]}
                        </span>
                        {exp.current && (
                            <span style={{
                                fontSize: 'var(--font-size-xs)',
                                color: 'var(--terminal-green)',
                                animation: 'pulse 2s ease-in-out infinite',
                            }}>
                                ● ACTIVE
                            </span>
                        )}
                    </div>

                    <div style={{
                        color: 'var(--terminal-white-bright)',
                        fontSize: 'var(--font-size-sm)',
                        fontWeight: 600,
                        marginBottom: '2px',
                    }}>
                        {exp.role}
                    </div>

                    <div style={{
                        color: typeColors[exp.type],
                        fontSize: 'var(--font-size-sm)',
                        marginBottom: '2px',
                    }}>
                        {exp.organization}
                    </div>

                    <div style={{
                        color: 'var(--terminal-gray)',
                        fontSize: 'var(--font-size-xs)',
                        marginBottom: '8px',
                    }}>
                        {exp.period} · {exp.location}
                    </div>

                    {exp.bullets.map((bullet, j) => (
                        <div key={j} style={{
                            color: 'var(--terminal-gray-light)',
                            fontSize: 'var(--font-size-xs)',
                            lineHeight: 1.6,
                            paddingLeft: '12px',
                            position: 'relative',
                            marginBottom: '4px',
                        }}>
                            <span style={{
                                position: 'absolute',
                                left: 0,
                                color: typeColors[exp.type],
                            }}>▹</span>
                            {bullet}
                        </div>
                    ))}
                </motion.div>
            ))}

            {/* Achievements section */}
            <motion.div variants={item} style={{
                marginTop: '24px',
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: '16px',
            }}>
                <div style={{
                    color: 'var(--terminal-amber)',
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 600,
                    marginBottom: '12px',
                    textShadow: 'var(--glow-amber)',
                }}>
                    🏅 Achievements
                </div>
                {achievements.map((a, i) => (
                    <motion.div key={i} variants={item} style={{
                        padding: '8px 12px',
                        marginBottom: '6px',
                        background: 'var(--bg-card)',
                        borderRadius: '6px',
                        border: '1px solid var(--border-subtle)',
                    }}>
                        <div style={{
                            color: 'var(--terminal-amber)',
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 500,
                        }}>
                            {a.icon} {a.title}
                        </div>
                        <div style={{
                            color: 'var(--terminal-gray-light)',
                            fontSize: 'var(--font-size-xs)',
                            marginTop: '2px',
                        }}>
                            {a.description}
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </motion.div>
    );
}
