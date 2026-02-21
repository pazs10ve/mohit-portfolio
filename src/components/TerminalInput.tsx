import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { extendedAutocomplete } from '../data/commands';

interface TerminalInputProps {
    onCommand: (command: string) => void;
    disabled?: boolean;
}

export default function TerminalInput({ onCommand, disabled }: TerminalInputProps) {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [selectedSuggestion, setSelectedSuggestion] = useState(-1);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!disabled) {
            inputRef.current?.focus();
        }
    }, [disabled]);

    // Always keep focus on the input
    useEffect(() => {
        const handleClick = () => {
            if (!disabled) inputRef.current?.focus();
        };
        window.addEventListener('click', handleClick);
        return () => window.removeEventListener('click', handleClick);
    }, [disabled]);

    const updateSuggestions = (value: string) => {
        if (value.length === 0) {
            setSuggestions([]);
            return;
        }
        const filtered = extendedAutocomplete.filter(cmd =>
            cmd.toLowerCase().startsWith(value.toLowerCase())
        );
        setSuggestions(filtered.slice(0, 5));
        setSelectedSuggestion(-1);
    };

    const handleSubmit = (command: string) => {
        const trimmed = command.trim();
        if (trimmed) {
            setHistory(prev => [...prev, trimmed]);
            onCommand(trimmed);
        }
        setInput('');
        setSuggestions([]);
        setHistoryIndex(-1);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (selectedSuggestion >= 0 && suggestions[selectedSuggestion]) {
                setInput(suggestions[selectedSuggestion]);
                setSuggestions([]);
                setSelectedSuggestion(-1);
            } else {
                handleSubmit(input);
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            if (suggestions.length > 0) {
                const idx = selectedSuggestion >= 0 ? selectedSuggestion : 0;
                setInput(suggestions[idx]);
                setSuggestions([]);
                setSelectedSuggestion(-1);
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (suggestions.length > 0) {
                setSelectedSuggestion(prev => Math.max(0, prev - 1));
            } else if (history.length > 0) {
                const newIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
                setHistoryIndex(newIndex);
                setInput(history[newIndex]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (suggestions.length > 0) {
                setSelectedSuggestion(prev =>
                    prev < suggestions.length - 1 ? prev + 1 : -1
                );
            } else if (historyIndex >= 0) {
                const newIndex = historyIndex + 1;
                if (newIndex >= history.length) {
                    setHistoryIndex(-1);
                    setInput('');
                } else {
                    setHistoryIndex(newIndex);
                    setInput(history[newIndex]);
                }
            }
        } else if (e.key === 'Escape') {
            setSuggestions([]);
            setSelectedSuggestion(-1);
        }
    };

    return (
        <div style={{ position: 'relative' }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 0',
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--font-size-base)',
            }}>
                <span style={{
                    color: 'var(--terminal-cyan)',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    textShadow: 'var(--glow-cyan)',
                }}>
                    visitor@mohit.dev
                </span>
                <span style={{ color: 'var(--terminal-white)' }}>~</span>
                <span style={{ color: 'var(--terminal-green)', textShadow: 'var(--glow-green)' }}>$</span>

                <div style={{ flex: 1, position: 'relative' }}>
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={e => {
                            setInput(e.target.value);
                            updateSuggestions(e.target.value);
                            setHistoryIndex(-1);
                        }}
                        onKeyDown={handleKeyDown}
                        disabled={disabled}
                        autoFocus
                        spellCheck={false}
                        autoComplete="off"
                        style={{
                            width: '100%',
                            background: 'transparent',
                            border: 'none',
                            outline: 'none',
                            color: 'var(--terminal-white)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: 'var(--font-size-base)',
                            caretColor: 'var(--terminal-green)',
                            caretShape: 'block',
                        }}
                        placeholder={disabled ? '' : 'type a command... (try "help")'}
                    />
                </div>
            </div>

            {/* Autocomplete dropdown */}
            {suggestions.length > 0 && (
                <div style={{
                    position: 'absolute',
                    bottom: '100%',
                    left: '0',
                    background: 'rgba(15, 17, 23, 0.95)',
                    border: '1px solid var(--border-glass)',
                    borderRadius: '6px',
                    padding: '4px',
                    marginBottom: '4px',
                    backdropFilter: 'blur(12px)',
                    zIndex: 10,
                    minWidth: '250px',
                }}>
                    {suggestions.map((s, i) => (
                        <div
                            key={s}
                            onClick={() => {
                                setInput(s);
                                setSuggestions([]);
                                inputRef.current?.focus();
                            }}
                            style={{
                                padding: '6px 12px',
                                fontSize: 'var(--font-size-sm)',
                                color: i === selectedSuggestion ? 'var(--terminal-green)' : 'var(--terminal-gray-light)',
                                background: i === selectedSuggestion ? 'rgba(0, 255, 65, 0.08)' : 'transparent',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontFamily: 'var(--font-mono)',
                                transition: 'all 0.15s ease',
                            }}
                            onMouseEnter={() => setSelectedSuggestion(i)}
                        >
                            {s}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
