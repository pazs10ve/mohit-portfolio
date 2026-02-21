import { motion } from 'framer-motion';
import { commands } from '../../data/commands';

export default function HelpOutput() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.03 },
        },
    };

    const item = {
        hidden: { opacity: 0, x: -5 },
        show: { opacity: 1, x: 0 },
    };

    const grouped = {
        navigation: commands.filter(c => c.category === 'navigation'),
        info: commands.filter(c => c.category === 'info'),
        system: commands.filter(c => c.category === 'system'),
    };

    const categoryLabels: Record<string, { label: string; color: string }> = {
        navigation: { label: 'Navigation', color: 'var(--terminal-cyan)' },
        info: { label: 'Information', color: 'var(--terminal-green)' },
        system: { label: 'System', color: 'var(--terminal-amber)' },
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            style={{ padding: '8px 0' }}
        >
            <motion.div variants={item} style={{
                color: 'var(--terminal-cyan)',
                fontSize: 'var(--font-size-base)',
                fontWeight: 600,
                marginBottom: '12px',
                textShadow: 'var(--glow-cyan)',
            }}>
                Available Commands
            </motion.div>

            {Object.entries(grouped).map(([category, cmds]) => (
                <div key={category} style={{ marginBottom: '16px' }}>
                    <motion.div variants={item} style={{
                        color: categoryLabels[category].color,
                        fontSize: 'var(--font-size-sm)',
                        fontWeight: 600,
                        marginBottom: '6px',
                        opacity: 0.8,
                    }}>
                        ── {categoryLabels[category].label} ──
                    </motion.div>

                    {cmds.map(cmd => (
                        <motion.div
                            key={cmd.name}
                            variants={item}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: '180px 1fr',
                                gap: '12px',
                                padding: '3px 0',
                                fontSize: 'var(--font-size-sm)',
                                alignItems: 'start',
                            }}
                        >
                            <span style={{
                                color: 'var(--terminal-green)',
                                fontWeight: 500,
                            }}>
                                {cmd.usage}
                            </span>
                            <span style={{ color: 'var(--terminal-gray-light)' }}>
                                {cmd.description}
                            </span>
                        </motion.div>
                    ))}
                </div>
            ))}

            <motion.div variants={item} style={{
                fontSize: 'var(--font-size-xs)',
                color: 'var(--terminal-gray)',
                marginTop: '8px',
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: '8px',
            }}>
                💡 Use <span style={{ color: 'var(--terminal-green)' }}>Tab</span> for autocomplete,{' '}
                <span style={{ color: 'var(--terminal-green)' }}>↑↓</span> for command history
            </motion.div>
        </motion.div>
    );
}
