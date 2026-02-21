import { motion } from 'framer-motion';
import { skillCategories } from '../../data/skills';

export default function SkillsOutput() {
    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.06 } },
    };
    const item = {
        hidden: { opacity: 0, y: 8 },
        show: { opacity: 1, y: 0 },
    };

    const levelBar = (level: number) => {
        const filled = '█'.repeat(level);
        const empty = '░'.repeat(5 - level);
        return filled + empty;
    };

    const levelColor = (level: number) => {
        if (level >= 5) return 'var(--terminal-green)';
        if (level >= 4) return 'var(--terminal-cyan)';
        if (level >= 3) return 'var(--terminal-amber)';
        return 'var(--terminal-gray-light)';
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
                ◈ Skills Matrix
            </motion.div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '16px',
            }}>
                {skillCategories.map(category => (
                    <motion.div
                        key={category.name}
                        variants={item}
                        style={{
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border-subtle)',
                            borderRadius: '8px',
                            padding: '16px',
                            transition: 'all 0.2s ease',
                        }}
                        whileHover={{
                            borderColor: 'rgba(0, 229, 255, 0.2)',
                        }}
                    >
                        <div style={{
                            color: 'var(--terminal-cyan)',
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 600,
                            marginBottom: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                        }}>
                            <span style={{ fontSize: 'var(--font-size-md)' }}>{category.icon}</span>
                            {category.name}
                        </div>

                        {category.skills.map(skill => (
                            <div key={skill.name} style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '8px',
                                padding: '3px 0',
                                fontSize: 'var(--font-size-xs)',
                            }}>
                                <span style={{
                                    color: 'var(--terminal-white)',
                                    minWidth: '120px',
                                }}>
                                    {skill.name}
                                </span>
                                <span style={{
                                    color: levelColor(skill.level),
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '10px',
                                    letterSpacing: '1px',
                                    textShadow: skill.level >= 4 ? `0 0 6px ${levelColor(skill.level)}44` : 'none',
                                }}>
                                    {levelBar(skill.level)}
                                </span>
                            </div>
                        ))}
                    </motion.div>
                ))}
            </div>

            <motion.div variants={item} style={{
                marginTop: '16px',
                fontSize: 'var(--font-size-xs)',
                color: 'var(--terminal-gray)',
                display: 'flex',
                gap: '16px',
                flexWrap: 'wrap',
            }}>
                <span><span style={{ color: 'var(--terminal-green)' }}>█████</span> Expert</span>
                <span><span style={{ color: 'var(--terminal-cyan)' }}>████</span>░ Advanced</span>
                <span><span style={{ color: 'var(--terminal-amber)' }}>███</span>░░ Intermediate</span>
            </motion.div>
        </motion.div>
    );
}
