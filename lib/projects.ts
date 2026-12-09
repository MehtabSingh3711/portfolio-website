import { profile } from './profile'
import type { ProjectSlug } from './case-studies'

export type Project = {
  slug: ProjectSlug
  repository: string
  title: string
  category: string
  summary: string
  problem: string
  approach: string
  metrics: { value: string; label: string }[]
  stack: string[]
  image: { src: string; alt: string }
  link?: { url: string; label: string }
  references?: { url: string; label: string }[]
}

export const projects: Project[] = [
  {
    slug: 'cross-chain-crypto-risk',
    image: { src: '/projects/cross-chain-crypto-risk.webp', alt: 'A wallet surrounded by a graph of linked transactions on a chartreuse field' },
    repository: 'Capstone-Project',
    title: 'Cross-Chain Crypto Risk Dashboard',
    category: 'Graph ML',
    summary: 'Ranks Ethereum wallets for phishing-risk review and examines verified links to TRON using transaction data.',
    problem: 'Analysts need to prioritize a small review queue when flagged wallets are rare and any cross-chain connection needs supporting evidence.',
    approach: 'Normalize transfers into a shared schema. Score Ethereum with an RGCN, apply separate TRON rules, and require documented evidence before linking wallets.',
    metrics: [
      { value: '70%', label: 'Frozen RGCN precision@100' },
      { value: '0.888', label: 'GraphSAGE ROC AUC' },
      { value: '708', label: 'MLflow runs' },
    ],
    stack: ['Python', 'PyTorch', 'scikit-learn', 'XGBoost', 'LightGBM', 'MLflow'],
    references: [{ label: 'Evaluation and limitations', url: `${profile.github}/Capstone-Project#results-at-a-glance` }],
  },
  {
    slug: 'nyaya-ai',
    image: { src: '/projects/nyaya-ai.webp', alt: 'Scales of justice above a marked-up contract on a marigold field' },
    repository: 'nyaya-ai',
    title: 'Nyaya AI',
    category: 'Legal RAG',
    summary: 'An Indian legal research and contract-review assistant that streams clause findings with citations to supporting sources.',
    problem: 'A review is only as useful as its evidence. Users need to see the statutory sources and know when the system lacks support for an answer.',
    approach: 'Combine dense and sparse retrieval in Qdrant, rerank with a cross-encoder, then apply a cite-or-refuse check before generating an answer.',
    metrics: [
      { value: '33,603', label: 'Statutory sections' },
      { value: '95.8%', label: 'Citation precision' },
      { value: '92.4%', label: 'Clause extraction F1' },
    ],
    stack: ['Python', 'FastAPI', 'Next.js', 'Qdrant', 'BGE-M3', 'Redis'],
    link: { label: 'Walkthrough', url: `${profile.github}/nyaya-ai/blob/HEAD/NyayaAI-Demo.mp4` },
    references: [{ label: 'Evaluation report', url: `${profile.github}/nyaya-ai/blob/HEAD/docs/accuracy_and_evaluation.md` }],
  },
  {
    slug: 'poetrydna',
    image: { src: '/projects/poetrydna.webp', alt: 'An illustrated poet, highlighted verse, and a line plot on a lavender field' },
    repository: 'PoetryDNA',
    title: 'PoetryDNA',
    category: 'Explainable NLP',
    summary: 'Attributes poetry to one of six authors using a neural classifier, linguistic features, and interactive explanations.',
    problem: 'An author prediction is difficult to interpret without a way to inspect the writing patterns, related lines, and model uncertainty.',
    approach: 'Fuse DistilBERT and LightGBM predictions, retrieve similar lines with Sentence-BERT, and visualize attention and uncertainty in React.',
    metrics: [
      { value: '88.53%', label: 'Held-out accuracy' },
      { value: '0.88', label: 'Macro F1' },
      { value: '6', label: 'Poets' },
    ],
    stack: ['PyTorch', 'DistilBERT', 'LightGBM', 'Sentence-BERT', 'FastAPI', 'React', 'Docker'],
    link: { label: 'Model API', url: 'https://huggingface.co/spaces/mehtabsingh3711/PoetryDNA-DL' },
  },
  {
    slug: 'sage',
    image: { src: '/projects/sage.webp', alt: 'A study agent and connected source cards arranged around an open notebook on a mint field' },
    repository: 'S.A.G.E',
    title: 'S.A.G.E.',
    category: 'Agentic AI',
    summary: 'Turns a syllabus into Obsidian-ready study notes using an agent workflow that plans topics, checks coverage, and follows up when needed.',
    problem: 'A syllabus names topics without tying them to the reading material or providing a study sequence.',
    approach: 'Use LangGraph to coordinate planning, NotebookLM retrieval, coverage checks, Ollama synthesis, optional visuals, and Markdown export.',
    metrics: [
      { value: '6', label: 'Workflow nodes' },
      { value: '2', label: 'Default follow-up limit' },
      { value: '3', label: 'Default topics per cluster' },
    ],
    stack: ['Python', 'LangGraph', 'Ollama', 'NotebookLM', 'Obsidian', 'Markdown'],
    link: { label: 'Walkthrough', url: 'https://github.com/user-attachments/assets/9aa1934d-4845-43ec-a9f6-58d00fdbee7e' },
  },
  {
    slug: 'flight-delay-prediction',
    image: { src: '/projects/flight-delay-prediction.webp', alt: 'A passenger jet, route arc, and clock over a sky-blue field' },
    repository: 'FlightDelayPrediction',
    title: 'Flight Delay Prediction',
    category: 'Predictive ML',
    summary: 'A Streamlit dashboard that estimates flight delay in minutes and gives the estimated risk level for a flight scenario.',
    problem: 'Schedule information alone gives travelers little context about the likelihood or size of a potential delay.',
    approach: 'Convert route, carrier, and schedule inputs into model features, then display the estimated delay and its risk category together.',
    metrics: [
      { value: '7', label: 'Scenario inputs' },
      { value: '3', label: 'Risk levels' },
      { value: 'min', label: 'Delay estimate unit' },
    ],
    stack: ['Python', 'Streamlit', 'scikit-learn', 'Pandas', 'NumPy', 'Git LFS'],
    references: [{ label: 'Dashboard and risk rules', url: `${profile.github}/FlightDelayPrediction/blob/main/dashboard.py` }],
  },
  {
    slug: 'azure-audio-analytics',
    image: { src: '/projects/azure-audio-analytics.webp', alt: 'A microphone, waveform, transcript, and cloud blocks on a cobalt field' },
    repository: 'Audio-Analytics-Dashboard-Using-Azure',
    title: 'Azure Audio Analytics',
    category: 'Cloud Data Pipeline',
    summary: 'Transcribes audio, redacts personally identifiable information, and presents sentiment, topics, and summaries in a dashboard.',
    problem: 'Listening to every recording is time-intensive, and downstream analysis benefits from avoiding unnecessary exposure of personal information.',
    approach: 'Store uploads in Azure Blob Storage, transcribe with Azure Speech, and analyze the redacted transcript with Gemini. Cache results for repeat files.',
    metrics: [
      { value: '2', label: 'Audio formats' },
      { value: '3', label: 'Analysis outputs' },
      { value: '3', label: 'Storage containers' },
    ],
    stack: ['Python', 'Flask', 'Azure Blob Storage', 'Azure Speech', 'Gemini'],
  },
  {
    slug: 'f1-pace-predictor',
    image: { src: '/projects/f1-pace-predictor.webp', alt: 'An open-wheel race car with a telemetry trace on a scarlet field' },
    repository: 'F1-Pace-Predictor-Dashboard',
    title: 'F1 Pace Predictor',
    category: 'Sports Analytics',
    summary: 'Explores Formula 1 telemetry and predicts lap times for what-if scenarios using circuit-specific machine learning models.',
    problem: 'Driver pace depends on the circuit, tyre age, stint, and weather. A single predicted time has little meaning without those inputs.',
    approach: 'Use FastF1 and Plotly for session analysis, then evaluate XGBoost and LightGBM models separately for each circuit.',
    metrics: [
      { value: '2018–24', label: 'Season coverage' },
      { value: '0.700 s', label: 'Bahrain test RMSE' },
      { value: '5', label: 'Telemetry channels' },
    ],
    stack: ['Python', 'FastF1', 'XGBoost', 'LightGBM', 'Streamlit', 'Plotly', 'Gemini'],
    link: { label: 'Dashboard', url: 'https://f1-pace-predictor-dashboard.streamlit.app/' },
    references: [{ label: 'Training notebook', url: `${profile.github}/F1-Pace-Predictor-Dashboard/blob/HEAD/MachineLearning.ipynb` }],
  },
]

export function getProjectUrl(project: Project) {
  return `/projects/${project.slug}`
}

export function getProjectSource(project: Project) {
  return `${profile.github}/${project.repository}`
}
