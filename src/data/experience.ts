export interface Experience {
    id: string;
    role: string;
    organization: string;
    location: string;
    period: string;
    type: 'research' | 'work' | 'education' | 'leadership';
    bullets: string[];
    current?: boolean;
}

export const experiences: Experience[] = [
    {
        id: 'microdao',
        role: 'AI Research Intern',
        organization: 'MicroDAO.bio',
        location: 'Remote',
        period: 'July 2025 – Present',
        type: 'research',
        current: true,
        bullets: [
            'Built end-to-end pipelines for Anti-Microbial Resistance (AMR) prediction with causal inference and explainability focus.',
            'Fine-tuned DNA foundational models and LLMs to predict AMR onset and identify key covariates and gene expressions.',
            'Developed AIRA - a bioinformatics research platform assissted by Autonomous agents, sandbox execution environment and integrated workflows',
            'Developed GenPeptAI - a bioinformatics platform for peptide sequence analysis, property prediction and causal generation',
        ],
    },
    {
        id: 'iit-bhilai',
        role: 'Research Intern',
        organization: 'IIT Bhilai',
        location: 'Chhattisgarh, India',
        period: 'Jan 2025 – June 2025',
        type: 'research',
        bullets: [
            'Worked on Multimodal Deep Learning for Radiology Report Generation Using Segmentation-Guided Attention.',
            'Developed a deep learning framework for chest X-ray report generation using multi-modal feature alignment and segmentation fusion.',
        ],
    },
    {
        id: 'robotics-society-nith',
        role: 'Executive',
        organization: 'Robotics Society, NIT Hamirpur',
        location: 'NIT Hamirpur',
        period: '2023 – 2025',
        type: 'leadership',
        bullets: [
            'Coordinated robotics projects and led technical workshops for students.',
            'Developed a vision goggle for visually impaired and assisted',
            'Developed bots for different competitions using computer vision, ROS and control algorithms'
        ],
    },
    {
        id: 'vibhav-nith',
        role: 'Executive',
        organization: 'Vibhav Technical Club',
        location: 'NIT Hamirpur',
        period: '2023 – Present',
        type: 'leadership',
        bullets: [
            'Managed technical events and collaborative builds for Nimbus Fest.',
            'Built autonomous waste collection and segregation bot using ROS and computer vision',
            'Developed ArchCAD : a 3D house planner from natural language input using diffusion models',
        ],
    },
];

export const achievements = [
    {
        icon: '🏆',
        title: 'Winner — Open Exhibition @ Nimbus Tech Fest',
        description: 'Presented DeepFake generator showcasing AI synthesis capabilities.',
    },
    {
        icon: '🥈',
        title: '2nd Place — Abhigya Poster Presentation',
        description: 'Presented ArchCAD, a 3D house planner from natural language input.',
    },
];
