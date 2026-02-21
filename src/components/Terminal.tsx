import { useState, useRef, useEffect, useCallback, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import TerminalInput from './TerminalInput';
import WhoamiOutput from './outputs/WhoamiOutput';
import HelpOutput from './outputs/HelpOutput';
import ProjectsOutput from './outputs/ProjectsOutput';
import ExperienceOutput from './outputs/ExperienceOutput';
import SkillsOutput from './outputs/SkillsOutput';
import ContactOutput from './outputs/ContactOutput';
import AchievementsOutput from './outputs/AchievementsOutput';

interface HistoryEntry {
    id: number;
    command: string;
    output: ReactNode;
}

const welcomeMessage = (
    <div style={{ padding: '0 0 8px 0' }}>
        <div style={{
            color: 'var(--terminal-green)',
            fontSize: 'var(--font-size-sm)',
            textShadow: 'var(--glow-green)',
            lineHeight: 1.6,
        }}>
            Welcome to <span style={{ fontWeight: 700 }}>mohit.dev</span> — Neural Terminal v1.0
        </div>
        <div style={{
            color: 'var(--terminal-gray-light)',
            fontSize: 'var(--font-size-xs)',
            lineHeight: 1.5,
            marginTop: '4px',
        }}>
            Type <span style={{ color: 'var(--terminal-green)' }}>help</span> to see available commands,
            or try <span style={{ color: 'var(--terminal-green)' }}>whoami</span> to get started.
        </div>
        <div style={{
            marginTop: '12px',
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
        }}>
            {['whoami', 'ls projects/', 'skills --matrix', 'cat experience.md', 'contact'].map(cmd => (
                <span
                    key={cmd}
                    style={{
                        display: 'inline-block',
                        fontSize: 'var(--font-size-xs)',
                        color: 'var(--terminal-cyan)',
                        background: 'rgba(0, 229, 255, 0.06)',
                        border: '1px solid rgba(0, 229, 255, 0.15)',
                        padding: '3px 10px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                    }}
                    data-cmd={cmd}
                >
                    {cmd}
                </span>
            ))}
        </div>
    </div>
);

const MIN_WIDTH = 500;
const MIN_HEIGHT = 350;

export default function Terminal() {
    const [history, setHistory] = useState<HistoryEntry[]>([
        { id: 0, command: '', output: welcomeMessage },
    ]);
    const [nextId, setNextId] = useState(1);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Resize state
    const [isMaximized, setIsMaximized] = useState(false);
    const [size, setSize] = useState({ width: 0, height: 0 });
    const [prevSize, setPrevSize] = useState({ width: 0, height: 0 });
    const terminalRef = useRef<HTMLDivElement>(null);
    const isResizing = useRef(false);

    // Initialize size on mount
    useEffect(() => {
        const w = Math.min(1300, window.innerWidth - 40);
        const h = window.innerHeight - 40;
        setSize({ width: w, height: h });
    }, []);

    const scrollToBottom = useCallback(() => {
        setTimeout(() => {
            if (scrollRef.current) {
                scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
            }
        }, 50);
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [history, scrollToBottom]);

    // Handle clickable command suggestions
    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.dataset.cmd) {
                handleCommand(target.dataset.cmd);
            }
        };
        document.addEventListener('click', handleClick);
        return () => document.removeEventListener('click', handleClick);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [nextId]);

    // Resize handler
    const startResize = useCallback((e: React.MouseEvent, direction: string) => {
        e.preventDefault();
        e.stopPropagation();
        isResizing.current = true;

        const startX = e.clientX;
        const startY = e.clientY;
        const startWidth = size.width;
        const startHeight = size.height;

        const onMouseMove = (moveE: MouseEvent) => {
            if (!isResizing.current) return;
            let newWidth = startWidth;
            let newHeight = startHeight;

            if (direction.includes('e')) {
                newWidth = Math.max(MIN_WIDTH, startWidth + (moveE.clientX - startX) * 2);
            }
            if (direction.includes('w')) {
                newWidth = Math.max(MIN_WIDTH, startWidth - (moveE.clientX - startX) * 2);
            }
            if (direction.includes('s')) {
                newHeight = Math.max(MIN_HEIGHT, startHeight + (moveE.clientY - startY) * 2);
            }
            if (direction.includes('n')) {
                newHeight = Math.max(MIN_HEIGHT, startHeight - (moveE.clientY - startY) * 2);
            }

            newWidth = Math.min(newWidth, window.innerWidth - 20);
            newHeight = Math.min(newHeight, window.innerHeight - 20);

            setSize({ width: newWidth, height: newHeight });
        };

        const onMouseUp = () => {
            isResizing.current = false;
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
        };

        document.body.style.cursor =
            direction === 'e' || direction === 'w' ? 'ew-resize' :
                direction === 'n' || direction === 's' ? 'ns-resize' :
                    direction === 'ne' || direction === 'sw' ? 'nesw-resize' : 'nwse-resize';
        document.body.style.userSelect = 'none';
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    }, [size]);

    const toggleMaximize = useCallback(() => {
        if (isMaximized) {
            setSize(prevSize);
            setIsMaximized(false);
        } else {
            setPrevSize(size);
            setSize({ width: window.innerWidth - 20, height: window.innerHeight - 20 });
            setIsMaximized(true);
        }
    }, [isMaximized, size, prevSize]);

    const handleCommand = useCallback((rawCommand: string) => {
        const command = rawCommand.trim().toLowerCase();
        let output: ReactNode;

        if (command === 'help') {
            output = <HelpOutput />;
        } else if (command === 'whoami') {
            output = <WhoamiOutput />;
        } else if (command.startsWith('ls projects') || command === 'ls') {
            output = <ProjectsOutput args={command} />;
        } else if (command.startsWith('cat projects/')) {
            output = <ProjectsOutput args={command} />;
        } else if (command === 'cat experience.md' || command === 'experience') {
            output = <ExperienceOutput />;
        } else if (command.startsWith('skills') || command === 'tech') {
            output = <SkillsOutput />;
        } else if (command === 'contact') {
            output = <ContactOutput />;
        } else if (command === 'achievements') {
            output = <AchievementsOutput />;
        } else if (command === 'clear') {
            setHistory([]);
            setNextId(prev => prev + 1);
            return;
        } else if (command.startsWith('echo ')) {
            const text = rawCommand.trim().slice(5);
            output = (
                <div style={{ color: 'var(--terminal-white)', fontSize: 'var(--font-size-sm)', padding: '4px 0' }}>
                    {text}
                </div>
            );
        } else if (command.startsWith('sudo')) {
            output = (
                <div style={{ color: 'var(--terminal-red)', fontSize: 'var(--font-size-sm)', padding: '4px 0' }}>
                    ⚠️ Nice try! sudo access requires direct collaboration.{' '}
                    <span style={{ color: 'var(--terminal-cyan)' }}>Try: contact</span>
                </div>
            );
        } else if (command === 'cd' || command.startsWith('cd ')) {
            output = (
                <div style={{ color: 'var(--terminal-amber)', fontSize: 'var(--font-size-sm)', padding: '4px 0' }}>
                    🔒 Navigation restricted. Use <span style={{ color: 'var(--terminal-green)' }}>ls projects/</span> to explore.
                </div>
            );
        } else if (command === 'pwd') {
            output = (
                <div style={{ color: 'var(--terminal-white)', fontSize: 'var(--font-size-sm)', padding: '4px 0' }}>
                    /home/visitor/mohit.dev
                </div>
            );
        } else if (command === 'date') {
            output = (
                <div style={{ color: 'var(--terminal-white)', fontSize: 'var(--font-size-sm)', padding: '4px 0' }}>
                    {new Date().toString()}
                </div>
            );
        } else if (command === 'neofetch') {
            output = (
                <div style={{ color: 'var(--terminal-cyan)', fontSize: 'var(--font-size-sm)', padding: '4px 0', whiteSpace: 'pre' }}>
                    {`   ◈ mohit.dev
  ╭──────────────────╮
  │ OS:     NeuralOS │
  │ Host:   NIT-HMR  │
  │ Kernel: PyTorch  │
  │ Shell:  Neural   │
  │ CPU:    Cortex   │
  │ GPU:    ∞ VRAM   │
  ╰──────────────────╯`}
                </div>
            );
        } else {
            output = (
                <div style={{ color: 'var(--terminal-red)', fontSize: 'var(--font-size-sm)', padding: '4px 0' }}>
                    command not found: {rawCommand.trim()}.{' '}
                    Type <span style={{ color: 'var(--terminal-green)' }}>help</span> for available commands.
                </div>
            );
        }

        setHistory(prev => [...prev, { id: nextId, command: rawCommand.trim(), output }]);
        setNextId(prev => prev + 1);
    }, [nextId]);

    const resizeHandleStyle = (cursor: string, position: React.CSSProperties): React.CSSProperties => ({
        position: 'absolute',
        zIndex: 10,
        cursor,
        ...position,
    });

    return (
        <motion.div
            ref={terminalRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{
                position: 'relative',
                zIndex: 1,
                width: size.width || '100%',
                maxWidth: '100vw',
                margin: '0 auto',
                height: size.height || 'calc(100vh - 40px)',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: isMaximized ? '0' : 'var(--terminal-border-radius)',
                overflow: 'hidden',
                border: '1px solid var(--border-subtle)',
                background: 'rgba(12, 12, 20, 0.9)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 0 60px rgba(0, 0, 0, 0.5), 0 0 120px rgba(0, 255, 65, 0.03)',
                alignSelf: 'center',
                marginTop: '10px',
            }}
        >
            {/* Resize handles */}
            {!isMaximized && (
                <>
                    {/* Edges */}
                    <div style={resizeHandleStyle('ew-resize', { top: 0, right: -3, width: 6, height: '100%' })}
                        onMouseDown={e => startResize(e, 'e')} />
                    <div style={resizeHandleStyle('ew-resize', { top: 0, left: -3, width: 6, height: '100%' })}
                        onMouseDown={e => startResize(e, 'w')} />
                    <div style={resizeHandleStyle('ns-resize', { bottom: -3, left: 0, width: '100%', height: 6 })}
                        onMouseDown={e => startResize(e, 's')} />
                    <div style={resizeHandleStyle('ns-resize', { top: -3, left: 0, width: '100%', height: 6 })}
                        onMouseDown={e => startResize(e, 'n')} />
                    {/* Corners */}
                    <div style={resizeHandleStyle('nwse-resize', { bottom: -3, right: -3, width: 12, height: 12 })}
                        onMouseDown={e => startResize(e, 'se')} />
                    <div style={resizeHandleStyle('nesw-resize', { bottom: -3, left: -3, width: 12, height: 12 })}
                        onMouseDown={e => startResize(e, 'sw')} />
                    <div style={resizeHandleStyle('nesw-resize', { top: -3, right: -3, width: 12, height: 12 })}
                        onMouseDown={e => startResize(e, 'ne')} />
                    <div style={resizeHandleStyle('nwse-resize', { top: -3, left: -3, width: 12, height: 12 })}
                        onMouseDown={e => startResize(e, 'nw')} />
                </>
            )}

            {/* Title bar */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px 16px',
                background: 'var(--bg-terminal-header)',
                borderBottom: '1px solid var(--border-subtle)',
                userSelect: 'none',
                flexShrink: 0,
            }}>
                {/* Traffic lights */}
                <div style={{ display: 'flex', gap: '8px', marginRight: '16px' }}>
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
                    <div
                        style={{
                            width: 12, height: 12, borderRadius: '50%', background: '#28c840',
                            cursor: 'pointer',
                            transition: 'box-shadow 0.2s ease',
                        }}
                        onClick={toggleMaximize}
                        onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 6px #28c840')}
                        onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
                        title={isMaximized ? 'Restore' : 'Maximize'}
                    />
                </div>
                <span style={{
                    color: 'var(--terminal-gray)',
                    fontSize: 'var(--font-size-xs)',
                    fontFamily: 'var(--font-mono)',
                }}>
                    visitor@mohit.dev — Neural Terminal
                </span>
            </div>

            {/* Terminal output area */}
            <div
                ref={scrollRef}
                style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '16px 20px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--font-size-sm)',
                }}
            >
                {history.map(entry => (
                    <div key={entry.id} style={{ marginBottom: '12px' }}>
                        {entry.command && (
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                marginBottom: '4px',
                                fontSize: 'var(--font-size-base)',
                            }}>
                                <span style={{ color: 'var(--terminal-cyan)', fontWeight: 600, textShadow: 'var(--glow-cyan)' }}>
                                    visitor@mohit.dev
                                </span>
                                <span style={{ color: 'var(--terminal-white)' }}>~</span>
                                <span style={{ color: 'var(--terminal-green)', textShadow: 'var(--glow-green)' }}>$</span>
                                <span style={{ color: 'var(--terminal-white)' }}>{entry.command}</span>
                            </div>
                        )}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                        >
                            {entry.output}
                        </motion.div>
                    </div>
                ))}
            </div>

            {/* Input area */}
            <div style={{
                padding: '12px 20px',
                borderTop: '1px solid var(--border-subtle)',
                background: 'rgba(10, 10, 15, 0.6)',
                flexShrink: 0,
            }}>
                <TerminalInput onCommand={handleCommand} />
            </div>
        </motion.div>
    );
}
