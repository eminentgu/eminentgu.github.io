export interface Paper {
  id: string;
  title: string;
  venue: string;
  role: string;
  method: string;
  result: string;
  contribution: string;
  figure?: string;
  figureAlt?: string;
  paper?: string;
  code?: string;
}

export const papers: Paper[] = [
  {
    id: 'pub-aaai2026', title: 'MRPD · Multimodal Robust Prompt Distillation', venue: 'AAAI 2026', role: 'Co-first author, listed first',
    method: 'Image, text and point-cloud teachers guide a compact set of 3D prompts during training. At inference, only the 3D student needs to run.',
    result: 'Across eight ModelNet40 corruptions, mean robust accuracy reached 72.58%, up from 65.89% with standard 3D adversarial training.',
    contribution: 'I co-designed the distillation method, ran the PointNet, DGCNN and PointBERT benchmarks, and drafted the manuscript.',
    figure: 'mrpd', figureAlt: 'MRPD training diagram showing multimodal teachers guiding the point-cloud student.',
    paper: 'https://doi.org/10.1609/aaai.v40i6.42429', code: 'https://github.com/eminentgu/MRPD',
  },
  {
    id: 'pub1', title: 'DMMPT · Dynamic Multimodal Prompt Tuning', venue: 'ECAI 2024', role: 'First author',
    method: 'A small generator conditions visual and textual prompts on the geometry of each point cloud while the underlying models stay frozen.',
    result: 'With four training examples per class on ModelNet40, accuracy rose from 78.9% with PointCLIPV2 to 88.5%. The work led to granted patent CN119399577B.',
    contribution: 'I conceived the prompt generator, implemented the few-shot benchmarks and wrote the first draft.',
    figure: 'dmmpt', figureAlt: 'DMMPT architecture showing how the shape of an input object conditions its prompts.',
    paper: 'https://doi.org/10.3233/FAIA240559', code: 'https://github.com/eminentgu/DMMPT',
  },
  {
    id: 'pub-iccv2025', title: 'CIARD · Iterative robustness distillation', venue: 'ICCV 2025', role: 'Fourth author',
    method: 'A fixed teacher anchors clean predictions while a second, periodically updated teacher supplies robustness supervision.',
    result: 'On CIFAR-10, a ResNet-18 student improved clean accuracy from 87.36% to 88.87% and FGSM accuracy from 61.20% to 61.88% over MTARD.',
    contribution: 'I led the core implementation and evaluation across multiple attacks.',
    figure: 'ciard', figureAlt: 'CIARD distillation cycle and its two teachers.', paper: 'https://doi.org/10.1109/ICCV51701.2025.00040', code: 'https://github.com/eminentgu/CIARD',
  },
  {
    id: 'pub-quest', title: 'QuEST · Auditing models after quantization', venue: 'IEEE T-IFS 2026', role: 'Fourth author',
    method: 'We compared full-precision and quantized versions of the same network to test which behaviors a pre-deployment audit could miss.',
    result: 'Clean accuracy on CIFAR-10 changed by only 0.10 percentage points after quantization, even as the model’s behavior on the security probe changed sharply.',
    contribution: 'I led the implementation and ran the full-precision and quantized evaluations.',
    figure: 'quest', figureAlt: 'Comparison of QuEST evaluation conditions before and after quantization.', paper: 'https://doi.org/10.1109/TIFS.2026.3671079',
  },
  {
    id: 'pub2', title: 'TriEn-Net · Large-scale 3D segmentation', venue: 'PRCV 2024', role: 'Fourth author',
    method: 'The model uses trigonometric encodings and attention to label points in large 3D scenes.',
    result: 'On SemanticKITTI it reached 57.8% mean intersection over union with 1.57 million parameters.',
    contribution: 'I worked on the segmentation framework as part of our undergraduate research project at NJUST.',
    figure: 'triennet', figureAlt: 'TriEn-Net architecture for point-cloud semantic segmentation.', paper: 'https://doi.org/10.1007/978-981-97-8508-7_29',
  },
  {
    id: 'pub-dream', title: 'DREAM · Safety across agent environments', venue: 'arXiv preprint', role: 'Second author',
    method: 'We followed a tool-using agent across connected environments to measure whether an earlier action could affect a later task.',
    result: 'Across twelve language models, mean contextual isolation was 50.74 out of 100. Testing each environment separately misses part of that interaction.',
    contribution: 'I helped formulate the cross-environment evaluation and design its methodology.',
    figure: 'dream', figureAlt: 'DREAM framework for evaluating linked environments.', paper: 'https://arxiv.org/abs/2512.19016',
  },
  {
    id: 'pub-e2at', title: 'E²AT · Embodied multimodal safety', venue: 'arXiv preprint', role: 'Second author',
    method: 'We trained a multimodal model to retain useful responses while refusing hazardous instructions, then tested its behavior on a JetCobot arm.',
    result: 'On JailBreakV-28K, weighted attack success for LLaVA-1.5-7B fell from 0.452 to 0.054.',
    contribution: 'I co-authored the study linking multimodal defense evaluation with physical manipulation.',
    figure: 'e2at', figureAlt: 'E²AT study diagram connecting multimodal safety training and embodied evaluation.', paper: 'https://arxiv.org/abs/2503.04833',
  },
  {
    id: 'pub-squirl', title: 'SQUIRL · Retrieving safety skills for tool use', venue: 'Submitted manuscript', role: 'Indexing pipeline',
    method: 'The runtime retrieves relevant safety guidance from a library before an agent proceeds with a proposed tool call.',
    result: 'In the team’s matched development evaluation, 351 of 400 trajectories were judged safe, compared with 318 for GuardAgent.',
    contribution: 'I rebuilt initialization for roughly 47,000 records with semantic indexing, checkpoint recovery and structured logging.',
    figure: 'squirl', figureAlt: 'SQUIRL offline skill library and runtime retrieval flow.',
  },
  {
    id: 'pub-camel', title: 'CAMEL · Joint ownership of generated 3D scenes', venue: 'Submitted manuscript', role: 'Contributing author',
    method: 'We studied how to encode ownership messages in generated 3D Gaussian splats and recover them from the resulting scene.',
    result: 'In the reported LGM setting, the team recovered 32-bit messages with 100% extraction accuracy and measured 68.30 dB PSNR.',
    contribution: 'I contributed to the collaborative 3D watermarking study.',
  },
];
