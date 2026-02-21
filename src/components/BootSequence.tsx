import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const bootLines = [
    { text: 'BIOS v3.14.159 — Neural Architecture System', delay: 0 },
    { text: 'Checking memory... 32GB OK', delay: 150 },
    { text: 'Initializing GPU clusters... [████████████] DONE', delay: 300 },
    { text: 'Loading kernel modules...', delay: 500 },
    { text: '  ├─ pytorch.core .............. loaded', delay: 650 },
    { text: '  ├─ transformers.engine ....... loaded', delay: 800 },
    { text: '  ├─ diffusion.pipeline ........ loaded', delay: 950 },
    { text: '  ├─ bioai.genomics ............ loaded', delay: 1100 },
    { text: '  └─ agent.framework ........... loaded', delay: 1250 },
    { text: '', delay: 1350 },
    { text: 'Mounting neural filesystem...', delay: 1400 },
    { text: '  /projects    — 22 entries', delay: 1500 },
    { text: '  /experience  — 5 entries', delay: 1600 },
    { text: '  /skills      — 6 categories', delay: 1700 },
    { text: '', delay: 1800 },
    { text: 'Establishing neural links... OK', delay: 1900 },
    { text: 'Running self-diagnostics... PASSED', delay: 2100 },
    { text: '', delay: 2200 },
    { text: '╔══════════════════════════════════════════════╗', delay: 2300 },
    { text: '║  CONNECTION ESTABLISHED                      ║', delay: 2400 },
    { text: '║  Welcome to mohit.dev — Neural Terminal v1.0 ║', delay: 2500 },
    { text: '╚══════════════════════════════════════════════╝', delay: 2600 },
];

interface BootSequenceProps {
    onComplete: () => void;
}

export default function BootSequence({ onComplete }: BootSequenceProps) {
    const [visibleLines, setVisibleLines] = useState<number>(0);
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const timers: ReturnType<typeof setTimeout>[] = [];

        bootLines.forEach((line, index) => {
            const timer = setTimeout(() => {
                setVisibleLines(index + 1);
            }, line.delay);
            timers.push(timer);
        });

        // Auto-complete after last line
        const completeTimer = setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 600);
        }, bootLines[bootLines.length - 1].delay + 800);
        timers.push(completeTimer);

        return () => timers.forEach(clearTimeout);
    }, [onComplete]);

    // Skip on click or keypress
    useEffect(() => {
        const handleSkip = () => {
            setIsExiting(true);
            setTimeout(onComplete, 300);
        };

        window.addEventListener('keydown', handleSkip);
        window.addEventListener('click', handleSkip);

        return () => {
            window.removeEventListener('keydown', handleSkip);
            window.removeEventListener('click', handleSkip);
        };
    }, [onComplete]);

    return (
        <AnimatePresence>
            {!isExiting && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 1000,
                        background: '#0a0a0f',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        padding: '40px',
                        fontFamily: "var(--font-mono)",
                        overflow: 'hidden',
                    }}
                >
                    <div style={{
                        maxWidth: '700px',
                        margin: '0 auto',
                        width: '100%',
                    }}>
                        {bootLines.slice(0, visibleLines).map((line, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -5 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.1 }}
                                style={{
                                    fontSize: 'var(--font-size-sm)',
                                    lineHeight: '1.7',
                                    color: line.text.includes('CONNECTION')
                                        ? 'var(--terminal-green)'
                                        : line.text.includes('DONE') || line.text.includes('loaded') || line.text.includes('OK') || line.text.includes('PASSED')
                                            ? 'var(--terminal-green-dim)'
                                            : line.text.startsWith('╔') || line.text.startsWith('║') || line.text.startsWith('╚')
                                                ? 'var(--terminal-cyan)'
                                                : line.text.startsWith('  ├') || line.text.startsWith('  └')
                                                    ? 'var(--terminal-gray-light)'
                                                    : 'var(--terminal-white)',
                                    textShadow: line.text.includes('CONNECTION')
                                        ? 'var(--glow-green)'
                                        : line.text.startsWith('╔') || line.text.startsWith('║') || line.text.startsWith('╚')
                                            ? 'var(--glow-cyan)'
                                            : 'none',
                                    whiteSpace: 'pre',
                                }}
                            >
                                {line.text || '\u00A0'}
                            </motion.div>
                        ))}

                        <motion.div
                            animate={{ opacity: [1, 0] }}
                            transition={{ duration: 0.5, repeat: Infinity }}
                            style={{
                                display: 'inline-block',
                                width: '8px',
                                height: '16px',
                                background: 'var(--terminal-green)',
                                marginTop: '4px',
                                boxShadow: 'var(--glow-green)',
                            }}
                        />
                    </div>

                    <div style={{
                        position: 'absolute',
                        bottom: '24px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontSize: 'var(--font-size-xs)',
                        color: 'var(--terminal-gray)',
                        opacity: 0.5,
                    }}>
                        Press any key to skip
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
