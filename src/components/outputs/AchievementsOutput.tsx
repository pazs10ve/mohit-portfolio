import { motion } from 'framer-motion';
import { achievements } from '../../data/experience';

export default function AchievementsOutput() {
    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.08 } },
    };
    const item = {
        hidden: { opacity: 0, scale: 0.95 },
        show: { opacity: 1, scale: 1 },
    };

    return (
        <motion.div variants={container} initial="hidden" animate="show" style={{ padding: '8px 0' }}>
            <motion.div variants={item} style={{
                color: 'var(--terminal-amber)',
                fontSize: 'var(--font-size-base)',
                fontWeight: 600,
                marginBottom: '16px',
                textShadow: 'var(--glow-amber)',
            }}>
                🏆 Achievements
            </motion.div>

            {achievements.map((a, i) => (
                <motion.div
                    key={i}
                    variants={item}
                    style={{
                        background: 'var(--bg-card)',
                        border: '1px solid rgba(255, 171, 0, 0.15)',
                        borderRadius: '8px',
                        padding: '16px',
                        marginBottom: '10px',
                        transition: 'all 0.2s ease',
                    }}
                    whileHover={{
                        borderColor: 'rgba(255, 171, 0, 0.35)',
                        background: 'var(--bg-card-hover)',
                    }}
                >
                    <div style={{
                        color: 'var(--terminal-amber)',
                        fontSize: 'var(--font-size-sm)',
                        fontWeight: 600,
                        marginBottom: '4px',
                    }}>
                        {a.icon} {a.title}
                    </div>
                    <div style={{
                        color: 'var(--terminal-gray-light)',
                        fontSize: 'var(--font-size-xs)',
                        lineHeight: 1.6,
                    }}>
                        {a.description}
                    </div>
                </motion.div>
            ))}
        </motion.div>
    );
}
