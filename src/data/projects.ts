export interface Project {
    id: string;
    name: string;
    description: string;
    tech: string[];
    domain: ProjectDomain;
    link?: string;
    github?: string;
    highlight?: boolean;
}

export type ProjectDomain = 'ml-research' | 'genai' | 'bioai' | 'startups' | 'core-ml' | 'other';

export const domainLabels: Record<ProjectDomain, string> = {
    'ml-research': 'ML Research',
    'genai': 'GenAI & Agents',
    'bioai': 'BioAI',
    'startups': 'Startups',
    'core-ml': 'Core ML',
    'other': 'Other',
};

export const domainColors: Record<ProjectDomain, string> = {
    'ml-research': 'var(--domain-ml)',
    'genai': 'var(--domain-genai)',
    'bioai': 'var(--domain-bio)',
    'startups': 'var(--domain-startup)',
    'core-ml': 'var(--domain-core)',
    'other': 'var(--domain-other)',
};

export const projects: Project[] = [
    // ML Research
    {
        id: 'segattnfusion',
        name: 'SegAttnFusion',
        description: 'Multimodal deep learning framework for radiology report generation using segmentation-guided attention. Developed at IIT Bhilai.',
        tech: ['PyTorch', 'Transformers', 'Medical Imaging', 'Multi-Modal'],
        domain: 'ml-research',
        github: 'https://github.com/pazs10ve/SegAttnFusion',
        highlight: true,
    },
    {
        id: 'unet-transformer',
        name: 'UNet-Transformer',
        description: '3D tumor detection and multi-organ volumetric segmentation on BTCV dataset. Achieved 84.3% dice score using UNet Transformer architecture.',
        tech: ['PyTorch', 'Nibabel', 'UNet', '3D Segmentation'],
        domain: 'ml-research',
        github: 'https://github.com/pazs10ve/UNet-Transformer',
        highlight: true,
    },
    {
        id: 'plant-traits',
        name: 'Plant Traits Predictor',
        description: 'Multi-task learning model to predict plant traits from images using CNN backbone with multivariate regression loss on iNaturalist dataset.',
        tech: ['PyTorch', 'TorchVision', 'CNN', 'Multi-Task Learning'],
        domain: 'ml-research',
        github: 'https://github.com/pazs10ve/Plant-Traits-Prediction',
    },
    {
        id: 'bird-clef',
        name: 'Bird-Clef',
        description: 'Audio classification model for bird species identification from sound recordings using spectral analysis and deep learning.',
        tech: ['PyTorch', 'Audio Processing', 'Spectrograms', 'CNN'],
        domain: 'ml-research',
        github: 'https://github.com/pazs10ve/Bird-Clef',
    },
    {
        id: 'vehicle-turning',
        name: 'Vehicle Turning Pattern Prediction',
        description: 'Predicting vehicle turning patterns using computer vision and trajectory analysis models.',
        tech: ['PyTorch', 'OpenCV', 'Trajectory Analysis'],
        domain: 'ml-research',
        github: 'https://github.com/pazs10ve/Vehicle-Turning-Pattern-Prediction',
    },
    {
        id: 'spark',
        name: 'Spark',
        description: 'Crowd visual sentiment analysis — real-time emotion detection and visualization from crowd imagery.',
        tech: ['Python', 'OpenCV', 'Deep Learning', 'Sentiment'],
        domain: 'ml-research',
        github: 'https://github.com/pazs10ve/spark',
    },

    // GenAI & Agents
    {
        id: 'wrapup-ai',
        name: 'WrapUp.AI',
        description: 'AI agent that transforms messy meetings into clear summaries, action items, and follow-ups. End-to-end meeting intelligence.',
        tech: ['React', 'LLMs', 'AI Agents', 'NLP'],
        domain: 'genai',
        link: 'https://wrapupai.netlify.app/',
        github: 'https://github.com/pazs10ve/WrapUP.AI',
        highlight: true,
    },
    {
        id: 'cvgrow',
        name: 'CvGrow',
        description: 'AI-powered simplified resume builder platform for freshers. Intelligent suggestions and formatting.',
        tech: ['React', 'AI', 'NLP', 'Full Stack'],
        domain: 'genai',
        link: 'https://cvgrow.netlify.app/',
        github: 'https://github.com/pazs10ve/CvGrow',
    },
    {
        id: 'dayplanner',
        name: 'Tourist Day Planner',
        description: 'Agentic workflow to help tourists plan their dining and activity schedule using AI-powered recommendations.',
        tech: ['React', 'AI Agents', 'Agentic Workflows', 'APIs'],
        domain: 'genai',
        link: 'https://touristdayplanner.netlify.app/',
        github: 'https://github.com/pazs10ve/DayPlanner',
    },
    {
        id: 'vaanika-ai',
        name: 'Vaanika.AI',
        description: 'Multi-modal full stack AI studio for creatives. Generate, edit, and compose across text, image, and audio.',
        tech: ['React', 'Multi-Modal AI', 'Full Stack', 'Creative Tools'],
        domain: 'genai',
        github: 'https://github.com/pazs10ve/Vaanika.AI',
        highlight: true,
    },
    {
        id: 'docs-ai',
        name: 'Docs.ai',
        description: 'Document intelligence tool for analysts — smart extraction, summarization, and Q&A over documents.',
        tech: ['NLP', 'LLMs', 'RAG', 'Full Stack'],
        domain: 'genai',
        github: 'https://github.com/pazs10ve/Docs.ai',
    },
    {
        id: 'serenity',
        name: 'Serenity',
        description: 'AI-powered content editing platform. Smart uploads, automatic optimization, and intelligent categorization.',
        tech: ['React', 'AI', 'Video Processing', 'Cloud'],
        domain: 'genai',
        link: 'https://serenityai-three.vercel.app/',
        github: 'https://github.com/pazs10ve/serenity',
    },

    // BioAI
    {
        id: 'metadock-ml',
        name: 'Metadock-ML',
        description: 'ML pipeline for molecular docking and drug-target interaction prediction. Bridging computational biology and deep learning.',
        tech: ['Python', 'PyTorch', 'Molecular Docking', 'Drug Discovery'],
        domain: 'bioai',
        github: 'https://github.com/pazs10ve/Metadock-ML',
        highlight: true,
    },

    // Startups
    {
        id: 'kavinai',
        name: 'KavinAI',
        description: 'Access and manage all your computers from a single UI. Secure, efficient remote access platform.',
        tech: ['Next.js', 'TypeScript', 'Remote Access', 'Cloud Infrastructure'],
        domain: 'startups',
        link: 'https://www.kavinai.com/',
        github: 'https://github.com/pazs10ve/kavinai-website',
        highlight: true,
    },
    {
        id: 'cusgro',
        name: 'CUSGRO',
        description: 'AI Sales Co-Pilot — automates lead research, provides real-time call guidance, and handles post-call follow-ups. Boosts close rates by 40%.',
        tech: ['AI', 'Sales Tech', 'LLMs', 'Full Stack'],
        domain: 'startups',
        link: 'https://www.cusgro.com/',
        highlight: true,
    },

    // Core ML
    {
        id: 'pi0-impl',
        name: 'pi0 Implementation',
        description: 'From-scratch implementation of the pi0 paper — understanding vision-language models at the architecture level.',
        tech: ['PyTorch', 'Transformers', 'VLMs', 'Paper Implementation'],
        domain: 'core-ml',
        github: 'https://github.com/pazs10ve/pi0-implementation',
        highlight: true,
    },
    {
        id: 'diffusion-ldm',
        name: 'Latent Diffusion Model',
        description: 'Implementation of latent denoising diffusion model from scratch. Understanding generative models at first principles.',
        tech: ['PyTorch', 'Diffusion Models', 'VAE', 'U-Net'],
        domain: 'core-ml',
        github: 'https://github.com/pazs10ve/diffusion-ldm',
        highlight: true,
    },
    {
        id: 'sdxl-lora',
        name: 'SDXL LoRA Fine-Tune',
        description: 'Fine-tuning Stable Diffusion XL with LoRA adapters for custom image generation.',
        tech: ['Diffusers', 'LoRA', 'SDXL', 'Fine-Tuning'],
        domain: 'core-ml',
        github: 'https://github.com/pazs10ve/SDXL_LoRA_FineTune',
    },
    {
        id: 'llm-post-training',
        name: 'LLM Post-Training',
        description: 'Experiments in LLM post-training techniques — RLHF, DPO, and alignment methods.',
        tech: ['PyTorch', 'Transformers', 'RLHF', 'Alignment'],
        domain: 'core-ml',
        github: 'https://github.com/pazs10ve/llm-post-training',
    },
    {
        id: 'scratch-impl',
        name: 'Scratch Implementations',
        description: 'Neural network architectures implemented from scratch — understanding the fundamentals by building them.',
        tech: ['Python', 'NumPy', 'From Scratch', 'Neural Networks'],
        domain: 'core-ml',
        github: 'https://github.com/pazs10ve/Scratch-Implementations',
    },
];

export const domains = [...new Set(projects.map(p => p.domain))];

export function getProjectsByDomain(domain: ProjectDomain): Project[] {
    return projects.filter(p => p.domain === domain);
}

export function getProjectById(id: string): Project | undefined {
    return projects.find(p => p.id === id);
}

export function getHighlightedProjects(): Project[] {
    return projects.filter(p => p.highlight);
}
