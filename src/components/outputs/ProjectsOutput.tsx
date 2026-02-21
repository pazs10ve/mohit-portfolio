import { motion } from 'framer-motion';
import { projects, domainLabels, domainColors, getProjectsByDomain, getProjectById, type ProjectDomain } from '../../data/projects';

interface ProjectsOutputProps {
    args: string;
}

export default function ProjectsOutput({ args }: ProjectsOutputProps) {
    // Parse the subcommand
    // "ls projects/" -> show domains
    // "ls projects/genai" -> show projects in domain
    // "cat projects/<id>" -> show project detail

    const isCat = args.startsWith('cat');
    const path = args.replace(/^(ls|cat)\s+/, '').replace(/^projects\/?/, '').trim();

    // Cat a specific project
    if (isCat && path) {
        const projectId = path.replace('projects/', '');
        const project = getProjectById(projectId);

        if (!project) {
            // Try fuzzy match
            const fuzzy = projects.find(p =>
                p.name.toLowerCase().includes(projectId.toLowerCase()) ||
                p.id.toLowerCase().includes(projectId.toLowerCase())
            );
            if (fuzzy) return <ProjectDetail project={fuzzy} />;

            return (
                <div style={{ color: 'var(--terminal-red)', fontSize: 'var(--font-size-sm)', padding: '8px 0' }}>
                    cat: projects/{projectId}: No such file. Try <span style={{ color: 'var(--terminal-green)' }}>ls projects/</span> to see available projects.
                </div>
            );
        }
        return <ProjectDetail project={project} />;
    }

    // Ls a specific domain
    if (path && path !== '/') {
        const domain = path.replace('/', '') as ProjectDomain;
        const domainProjects = getProjectsByDomain(domain);

        if (domainProjects.length === 0) {
            return (
                <div style={{ color: 'var(--terminal-red)', fontSize: 'var(--font-size-sm)', padding: '8px 0' }}>
                    ls: projects/{path}: No such directory. Available: ml-research, genai, bioai, startups, core-ml
                </div>
            );
        }

        return <DomainListing domain={domain} projects={domainProjects} />;
    }

    // Default: show all domains
    return <DomainOverview />;
}

function DomainOverview() {
    const domains: ProjectDomain[] = ['ml-research', 'genai', 'bioai', 'startups', 'core-ml'];

    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.06 } },
    };
    const item = {
        hidden: { opacity: 0, x: -10 },
        show: { opacity: 1, x: 0 },
    };

    return (
        <motion.div variants={container} initial="hidden" animate="show" style={{ padding: '8px 0' }}>
            <motion.div variants={item} style={{
                color: 'var(--terminal-cyan)',
                fontSize: 'var(--font-size-base)',
                fontWeight: 600,
                marginBottom: '12px',
                textShadow: 'var(--glow-cyan)',
            }}>
                ~/projects/
            </motion.div>

            {domains.map(domain => {
                const count = getProjectsByDomain(domain).length;
                return (
                    <motion.div key={domain} variants={item} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '4px 0',
                        fontSize: 'var(--font-size-sm)',
                    }}>
                        <span style={{ color: domainColors[domain], width: '6px' }}>▸</span>
                        <span style={{ color: domainColors[domain], fontWeight: 500, minWidth: '140px' }}>
                            {domain}/
                        </span>
                        <span style={{ color: 'var(--terminal-gray-light)' }}>
                            {domainLabels[domain]}
                        </span>
                        <span style={{ color: 'var(--terminal-gray)', fontSize: 'var(--font-size-xs)' }}>
                            ({count} {count === 1 ? 'project' : 'projects'})
                        </span>
                    </motion.div>
                );
            })}

            <motion.div variants={item} style={{
                marginTop: '12px',
                fontSize: 'var(--font-size-xs)',
                color: 'var(--terminal-gray)',
            }}>
                Use <span style={{ color: 'var(--terminal-green)' }}>ls projects/&lt;domain&gt;</span> to explore a domain,
                or <span style={{ color: 'var(--terminal-green)' }}>cat projects/&lt;id&gt;</span> for details
            </motion.div>
        </motion.div>
    );
}

function DomainListing({ domain, projects: domainProjects }: { domain: ProjectDomain; projects: typeof projects }) {
    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.05 } },
    };
    const item = {
        hidden: { opacity: 0, y: 5 },
        show: { opacity: 1, y: 0 },
    };

    return (
        <motion.div variants={container} initial="hidden" animate="show" style={{ padding: '8px 0' }}>
            <motion.div variants={item} style={{
                color: domainColors[domain],
                fontSize: 'var(--font-size-base)',
                fontWeight: 600,
                marginBottom: '12px',
                textShadow: `0 0 10px ${domainColors[domain]}33`,
            }}>
                ~/projects/{domain}/ — {domainLabels[domain]}
            </motion.div>

            {domainProjects.map(project => (
                <motion.div
                    key={project.id}
                    variants={item}
                    style={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: '8px',
                        padding: '12px 16px',
                        marginBottom: '8px',
                        transition: 'all 0.2s ease',
                        cursor: 'default',
                    }}
                    whileHover={{
                        borderColor: `${domainColors[domain]}44`,
                        background: 'var(--bg-card-hover)',
                    }}
                >
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '4px',
                    }}>
                        <span style={{
                            color: domainColors[domain],
                            fontWeight: 600,
                            fontSize: 'var(--font-size-sm)',
                        }}>
                            {project.highlight ? '★ ' : ''}{project.name}
                        </span>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            {project.github && (
                                <a href={project.github} target="_blank" rel="noopener noreferrer"
                                    style={{ color: 'var(--terminal-gray-light)', fontSize: 'var(--font-size-xs)' }}>
                                    [github]
                                </a>
                            )}
                            {project.link && (
                                <a href={project.link} target="_blank" rel="noopener noreferrer"
                                    style={{ color: 'var(--terminal-cyan)', fontSize: 'var(--font-size-xs)' }}>
                                    [live]
                                </a>
                            )}
                        </div>
                    </div>
                    <div style={{
                        color: 'var(--terminal-gray-light)',
                        fontSize: 'var(--font-size-xs)',
                        lineHeight: 1.5,
                    }}>
                        {project.description}
                    </div>
                </motion.div>
            ))}

            <motion.div variants={item} style={{
                fontSize: 'var(--font-size-xs)',
                color: 'var(--terminal-gray)',
                marginTop: '8px',
            }}>
                Use <span style={{ color: 'var(--terminal-green)' }}>cat projects/&lt;id&gt;</span> for full details
                (e.g., <span style={{ color: 'var(--terminal-green)' }}>cat projects/{domainProjects[0]?.id}</span>)
            </motion.div>
        </motion.div>
    );
}

function ProjectDetail({ project }: { project: typeof projects[0] }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ padding: '8px 0' }}
        >
            <div style={{
                background: 'var(--bg-card)',
                border: `1px solid ${domainColors[project.domain]}33`,
                borderRadius: '10px',
                padding: '20px',
                maxWidth: '600px',
            }}>
                <div style={{
                    color: domainColors[project.domain],
                    fontSize: 'var(--font-size-lg)',
                    fontWeight: 700,
                    marginBottom: '4px',
                    textShadow: `0 0 10px ${domainColors[project.domain]}33`,
                }}>
                    {project.name}
                </div>

                <div style={{
                    display: 'inline-block',
                    background: `${domainColors[project.domain]}15`,
                    color: domainColors[project.domain],
                    fontSize: 'var(--font-size-xs)',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    border: `1px solid ${domainColors[project.domain]}33`,
                    marginBottom: '12px',
                }}>
                    {domainLabels[project.domain]}
                </div>

                <p style={{
                    color: 'var(--terminal-white)',
                    fontSize: 'var(--font-size-sm)',
                    lineHeight: 1.7,
                    marginBottom: '16px',
                }}>
                    {project.description}
                </p>

                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '6px',
                    marginBottom: '16px',
                }}>
                    {project.tech.map(t => (
                        <span key={t} style={{
                            fontSize: 'var(--font-size-xs)',
                            color: 'var(--terminal-cyan)',
                            background: 'rgba(0, 229, 255, 0.08)',
                            padding: '2px 8px',
                            borderRadius: '3px',
                            border: '1px solid rgba(0, 229, 255, 0.15)',
                        }}>
                            {t}
                        </span>
                    ))}
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer"
                            style={{
                                color: 'var(--terminal-white)',
                                fontSize: 'var(--font-size-sm)',
                                border: '1px solid var(--border-glass)',
                                padding: '6px 14px',
                                borderRadius: '6px',
                                transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={e => {
                                (e.target as HTMLElement).style.borderColor = 'var(--terminal-green)';
                                (e.target as HTMLElement).style.color = 'var(--terminal-green)';
                            }}
                            onMouseLeave={e => {
                                (e.target as HTMLElement).style.borderColor = 'var(--border-glass)';
                                (e.target as HTMLElement).style.color = 'var(--terminal-white)';
                            }}
                        >
                            ⟩ Source Code
                        </a>
                    )}
                    {project.link && (
                        <a href={project.link} target="_blank" rel="noopener noreferrer"
                            style={{
                                color: 'var(--bg-primary)',
                                fontSize: 'var(--font-size-sm)',
                                background: 'var(--terminal-cyan)',
                                padding: '6px 14px',
                                borderRadius: '6px',
                                fontWeight: 600,
                                transition: 'all 0.2s ease',
                            }}
                        >
                            ⟩ Live Demo
                        </a>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
