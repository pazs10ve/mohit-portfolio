export interface Command {
    name: string;
    description: string;
    usage: string;
    category: 'navigation' | 'info' | 'system';
}

export const commands: Command[] = [
    {
        name: 'help',
        description: 'Show available commands',
        usage: 'help',
        category: 'system',
    },
    {
        name: 'whoami',
        description: 'Learn about Mohit Sharma',
        usage: 'whoami',
        category: 'info',
    },
    {
        name: 'ls',
        description: 'List projects by domain',
        usage: 'ls projects/ | ls projects/<domain>',
        category: 'navigation',
    },
    {
        name: 'cat',
        description: 'View details of a project or file',
        usage: 'cat experience.md | cat projects/<id>',
        category: 'navigation',
    },
    {
        name: 'skills',
        description: 'Display technical skills matrix',
        usage: 'skills --matrix',
        category: 'info',
    },
    {
        name: 'contact',
        description: 'Show contact info and social links',
        usage: 'contact',
        category: 'info',
    },
    {
        name: 'achievements',
        description: 'View awards and accomplishments',
        usage: 'achievements',
        category: 'info',
    },
    {
        name: 'clear',
        description: 'Clear terminal output',
        usage: 'clear',
        category: 'system',
    },
];

export const commandNames = commands.map(c => c.name);

export const extendedAutocomplete = [
    'help',
    'whoami',
    'ls projects/',
    'ls projects/ml-research',
    'ls projects/genai',
    'ls projects/bioai',
    'ls projects/startups',
    'ls projects/core-ml',
    'cat experience.md',
    'cat projects/',
    'skills --matrix',
    'contact',
    'achievements',
    'clear',
];
