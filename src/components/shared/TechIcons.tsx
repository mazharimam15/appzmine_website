
"use client";

import {
  SiHtml5, SiCss3, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiRedux, SiTailwindcss, SiBootstrap, SiVuedotjs, SiAngular, SiSass,
  SiNodedotjs, SiDjango, SiFlask, SiSpringboot, SiDotnet, SiLaravel, SiFastapi, SiRuby, SiPhp, SiPython, SiJava, SiGo,
  SiMongodb, SiMysql, SiPostgresql, SiSqlite, SiRedis, SiOracle, SiMariadb, SiFirebase,
  SiTensorflow, SiPytorch, SiOpencv, SiKeras, SiScikitlearn, SiNumpy, SiPandas, SiAnaconda,
  SiEthereum, SiBitcoin, SiSolana, SiPolkadot, SiBinance, SiCardano, SiChainlink, SiAvalanche, SiSolidity, SiPolygon,
  SiFlutter, SiDart, SiSwift, SiKotlin,
  SiAmazonaws, SiGooglecloud, SiMicrosoftazure, SiDocker, SiKubernetes, SiGithub, SiJenkins, SiTerraform
} from "react-icons/si";
import { Bot } from "lucide-react";

export type TechIcon = {
  name: string;
  icon: React.ElementType;
  color: string;
  category: 'frontend' | 'backend' | 'databases' | 'ai' | 'blockchain' | 'cloud' | 'mobile';
};

export const frontendIcons: TechIcon[] = [
  { name: "HTML5", icon: SiHtml5, color: "#E34F26", category: 'frontend' },
  { name: "CSS3", icon: SiCss3, color: "#1572B6", category: 'frontend' },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", category: 'frontend' },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", category: 'frontend' },
  { name: "React", icon: SiReact, color: "#61DAFB", category: 'frontend' },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000", category: 'frontend' },
  { name: "Redux", icon: SiRedux, color: "#764ABC", category: 'frontend' },
  { name: "TailwindCSS", icon: SiTailwindcss, color: "#06B6D4", category: 'frontend' },
  { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3", category: 'frontend' },
  { name: "Vue.js", icon: SiVuedotjs, color: "#4FC08D", category: 'frontend' },
  { name: "Angular", icon: SiAngular, color: "#DD0031", category: 'frontend' },
  { name: "Sass", icon: SiSass, color: "#CC6699", category: 'frontend' },
];

export const backendIcons: TechIcon[] = [
  { name: "Node.js", icon: SiNodedotjs, color: "#339933", category: 'backend' },
  { name: "Express", icon: SiNodedotjs, color: "#4285F4", category: 'backend' },
  { name: "Django", icon: SiDjango, color: "#092E20", category: 'backend' },
  { name: "Flask", icon: SiFlask, color: "#000000", category: 'backend' },
  { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F", category: 'backend' },
  { name: ".NET", icon: SiDotnet, color: "#512BD4", category: 'backend' },
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20", category: 'backend' },
  { name: "FastAPI", icon: SiFastapi, color: "#009688", category: 'backend' },
  { name: "Ruby", icon: SiRuby, color: "#CC342D", category: 'backend' },
  { name: "PHP", icon: SiPhp, color: "#777BB4", category: 'backend' },
  { name: "Python", icon: SiPython, color: "#3776AB", category: 'backend' },
  { name: "Java", icon: SiJava, color: "#007396", category: 'backend' },
  { name: "Go", icon: SiGo, color: "#00ADD8", category: 'backend' },
];

export const databaseIcons: TechIcon[] = [
  { name: "MongoDB", icon: SiMongodb, color: "#47A248", category: 'databases' },
  { name: "MySQL", icon: SiMysql, color: "#4479A1", category: 'databases' },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", category: 'databases' },
  { name: "SQLite", icon: SiSqlite, color: "#003B57", category: 'databases' },
  { name: "Redis", icon: SiRedis, color: "#DC382D", category: 'databases' },
  { name: "Oracle", icon: SiOracle, color: "#F80000", category: 'databases' },
  { name: "MariaDB", icon: SiMariadb, color: "#003545", category: 'databases' },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28", category: 'databases' },
];

export const aiIcons: TechIcon[] = [
  { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00", category: 'ai' },
  { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C", category: 'ai' },
  { name: "OpenCV", icon: SiOpencv, color: "#5C3EE8", category: 'ai' },
  { name: "Keras", icon: SiKeras, color: "#D00000", category: 'ai' },
  { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E", category: 'ai' },
  { name: "NumPy", icon: SiNumpy, color: "#013243", category: 'ai' },
  { name: "Pandas", icon: SiPandas, color: "#150458", category: 'ai' },
  { name: "Anaconda", icon: SiAnaconda, color: "#44A833", category: 'ai' },
  { name: "Hugging Face", icon: Bot, category: 'ai', color: '#FFD000' },
  { name: "LangChain", icon: Bot, category: 'ai', color: '#6A0DAD' },
  { name: "OpenAI", icon: Bot, category: 'ai', color: '#4E4E4E' },
];

export const blockchainIcons: TechIcon[] = [
  { name: "Ethereum", icon: SiEthereum, color: "#3C3C3D", category: 'blockchain' },
  { name: "Bitcoin", icon: SiBitcoin, color: "#F7931A", category: 'blockchain' },
  { name: "Solana", icon: SiSolana, color: "#00FFA3", category: 'blockchain' },
  { name: "Polkadot", icon: SiPolkadot, color: "#E6007A", category: 'blockchain' },
  { name: "Binance", icon: SiBinance, color: "#F3BA2F", category: 'blockchain' },
  { name: "Cardano", icon: SiCardano, color: "#0033AD", category: 'blockchain' },
  { name: "Chainlink", icon: SiChainlink, color: "#375BD2", category: 'blockchain' },
  { name: "Avalanche", icon: SiAvalanche, color: "#E84142", category: 'blockchain' },
  { name: "Solidity", icon: SiSolidity, color: "#363636", category: 'blockchain' },
  { name: "Polygon", icon: SiPolygon, color: "#8247E5", category: 'blockchain' },
];

export const mobileIcons: TechIcon[] = [
  { name: "Flutter", icon: SiFlutter, color: "#02569B", category: 'mobile' },
  { name: "Dart", icon: SiDart, color: "#0175C2", category: 'mobile' },
  { name: "React Native", icon: SiReact, color: "#61DAFB", category: 'mobile' },
  { name: "Swift", icon: SiSwift, color: "#FA7343", category: 'mobile' },
  { name: "Kotlin", icon: SiKotlin, color: "#7F52FF", category: 'mobile' },
];

export const cloudIcons: TechIcon[] = [
    { name: "AWS", icon: SiAmazonaws, color: "#FF9900", category: 'cloud' },
    { name: "Google Cloud", icon: SiGooglecloud, color: "#4285F4", category: 'cloud' },
    { name: "Microsoft Azure", icon: SiMicrosoftazure, color: "#0078D4", category: 'cloud' },
    { name: "Docker", icon: SiDocker, color: "#2496ED", category: 'cloud' },
    { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5", category: 'cloud' },
    { name: "GitHub Actions", icon: SiGithub, color: "#2088FF", category: 'cloud' },
    { name: "Jenkins", icon: SiJenkins, color: "#D24939", category: 'cloud' },
    { name: "Terraform", icon: SiTerraform, color: "#7B42BC", category: 'cloud' },
];

export const allIcons: TechIcon[] = [
  ...frontendIcons,
  ...backendIcons,
  ...databaseIcons,
  ...aiIcons,
  ...blockchainIcons,
  ...cloudIcons,
  ...mobileIcons
];
