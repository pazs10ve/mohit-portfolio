export interface SkillCategory {
    name: string;
    icon: string;
    skills: Skill[];
}

export interface Skill {
    name: string;
    level: number; // 1-5
}

export const skillCategories: SkillCategory[] = [
    {
        name: 'Languages',
        icon: '⟩_',
        skills: [
            { name: 'Python', level: 5 },
            { name: 'C/C++', level: 4 },
            { name: 'TypeScript', level: 4 },
            { name: 'JavaScript', level: 4 },
            { name: 'Golang', level: 3 },
            { name: 'SQL', level: 3 },
        ],
    },
    {
        name: 'ML & Deep Learning',
        icon: '◈',
        skills: [
            { name: 'PyTorch', level: 5 },
            { name: 'TensorFlow', level: 4 },
            { name: 'LLMs & AI Agents', level: 4 },
            { name: 'Hugging Face', level: 4 },
            { name: 'n8n & ComfyUI', level: 4 },
        ],
    },
    {
        name: 'Full Stack',
        icon: '⚡',
        skills: [
            { name: 'React JS', level: 4 },
            { name: 'Next JS', level: 4 },
            { name: 'FastAPI', level: 4 },
            { name: 'MongoDB', level: 4 },
            { name: 'PostgreSQL', level: 3 },
            { name: 'Neo4j', level: 3 },
            { name: 'Microservices', level: 4 },
        ],
    },
    {
        name: 'MLOps',
        icon: '✦',
        skills: [
            { name: 'MLflow/W&B', level: 4 },
            { name: 'DVC', level: 4 },
            { name: 'Git, Docker', level: 5 },
            { name: 'K8s', level: 3 },
            { name: 'AWS', level: 3 },
            { name: 'GitHub Actions', level: 4 },
            { name: 'Prometheus', level: 3 },
            { name: 'Grafana', level: 3 },
        ],
    },
    {
        name: 'ML Core',
        icon: '⬡',
        skills: [
            { name: 'Transformers', level: 5 },
            { name: 'CNNs', level: 5 },
            { name: 'Diffusion Models', level: 4 },
            { name: 'VAEs', level: 4 },
            { name: 'GNNs', level: 3 },
            { name: 'U-Nets', level: 5 },
            { name: 'PINNs', level: 4 },
        ],
    },
    {
        name: 'Research Interests',
        icon: '◉',
        skills: [
            { name: 'BioAI', level: 5 },
            { name: 'RL', level: 4 },
            { name: 'Robotics', level: 4 },
            { name: 'CV & VLAs', level: 4 },
            { name: 'Generative Modelling', level: 4 },
        ],
    },
];
