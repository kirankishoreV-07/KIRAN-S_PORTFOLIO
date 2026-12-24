export const intro = ["Hi, I’m Kiran, an AI developer building agentic AI, computer vision and cloud solutions.", "I turn real-world problems into working software—here’s a look at my work."];
export const resumeUrl = '/assets/kiran-resume.pdf?v=be49605d89e5';

export type JourneyStop = { id:string; place:string; period:string; tags:string[]; body:string };
export const journey: JourneyStop[] = [
 { id:'geethaanjali', place:'Geethaanjali School, Erode', period:'Through Grade 10', tags:['School Foundation','Erode','Through Grade 10'],
   body:'Foundational schooling in Erode, through the 10th grade — where the basics of maths, science and curiosity were built.' },
 { id:'chaitanya', place:'Chaitanya Techno School', period:'Grades 11–12 · 2021–2023', tags:['Higher Secondary','Grades 11–12','2021–2023'],
   body:'Higher secondary education, grades 11 and 12, from 2021 to 2023 — the years the direction toward engineering and computing took shape.' },
 { id:'amrita', place:'Amrita Vishwa Vidyapeetham, Coimbatore', period:'2023–2027 · Currently pursuing', tags:['CSE (AI)','Coimbatore','2023–2027'],
   body:'B.Tech in Computer Science & Engineering (AI), Amrita School of AI. Currently pursuing.' },
];

export type ExperienceRole = { period:string; role:string; org:string; location:string; body:string };
export const experience: ExperienceRole[] = [
 { period:'May 2026 — Jun 2026', role:'AI/ML Intern', org:'Latlon Technologies Pvt. Ltd.', location:'Coimbatore, India',
   body:'Built a repo-read skill for the Lazarus agent in OpenClaw on AWS EC2. Any GitHub or GitLab URL becomes an architecture diagram and a CVE scan report in S3, with GitNexus mapping call graphs, execution flows and change impact. Added a five-step indexing fallback, freshness checks that skip repeat work, IAM roles and Secrets Manager.' },
 { period:'Apr 2025 — May 2025', role:'AI Developer Intern', org:'NetKathir Technologies Pvt. Ltd.', location:'Puducherry, India',
   body:'Developed a 3D conversational medical avatar with speech-to-text, NLP response generation and text-to-speech. Added real-time lip sync with a Node.js and OpenAI backend, ElevenLabs voices and Rhubarb phoneme-to-viseme mapping.' },
];
export type Recognition = { name:string; detail:string; badge:string };
export const recognition: Recognition[] = [
 { name:'Tata Technologies InnoVent-27', detail:'Top 10 of 7,500+ submissions · finals in progress', badge:'Top 10' },
 { name:'Bosch BGSW Hackathon', detail:'Software Supply Chain Guardian', badge:'Finalist' },
 { name:'Civic Stack Hackathon', detail:'IIT Delhi', badge:'Finalist' },
 { name:'AWS AI for Bharat', detail:'Hackathon finalist', badge:'Finalist' },
 { name:'Technova Hackathon', detail:'Hackathon finalist', badge:'Finalist' },
 { name:'2nd SmallAI Hackathon', detail:'Hackathon finalist', badge:'Finalist' },
];
export const worldRecord = { title:'Guinness World Record holder', detail:'Largest Electronic Keyboard Ensemble', year:'2017' };

export type ToolItem = { name:string; logo?:string; generic?:'database'|'target'|'api'|'network'|'brain' };
export type ToolCategory = { name:string; items:ToolItem[] };
export const toolkit: ToolCategory[] = [
 { name:'Languages', items:[
   { name:'Python', logo:'python' }, { name:'SQL', generic:'database' }, { name:'JavaScript', logo:'javascript' },
   { name:'TypeScript', generic:'api' }, { name:'Java', logo:'openjdk' }, { name:'C', logo:'c' }, { name:'C++', logo:'cplusplus' }, { name:'Bash', generic:'api' }, { name:'HTML', logo:'html5' }, { name:'CSS', logo:'css3' },
 ]},
 { name:'AI & Computer Vision', items:[
   { name:'PyTorch', logo:'pytorch' }, { name:'TensorFlow', logo:'tensorflow' }, { name:'scikit-learn', generic:'brain' }, { name:'OpenCV', logo:'opencv' },
   { name:'MediaPipe Holistic', logo:'mediapipe' }, { name:'Hugging Face', logo:'huggingface' },
   { name:'DistilBERT', logo:'huggingface' }, { name:'YOLOv11', generic:'target' }, { name:'RF-DETR', generic:'target' },
   { name:'ONNX', generic:'network' }, { name:'Roboflow', logo:'roboflow' }, { name:'NumPy', generic:'database' }, { name:'Pandas', generic:'database' },
   { name:'Reinforcement Learning', generic:'brain' }, { name:'Fine-Tuning (LoRA)', generic:'brain' }, { name:'ROS 2', generic:'network' },
 ]},
 { name:'Generative AI & Agents', items:[
   { name:'AI Agents', generic:'brain' }, { name:'RAG', generic:'database' }, { name:'LangGraph', generic:'network' }, { name:'LangChain', generic:'network' },
   { name:'Model Context Protocol (MCP)', generic:'api' }, { name:'Tool Calling', generic:'api' }, { name:'Structured Outputs', generic:'api' },
   { name:'LLM Evals', generic:'target' }, { name:'Guardrails', generic:'target' }, { name:'Azure AI Foundry', generic:'brain' },
   { name:'AWS Bedrock', generic:'brain' }, { name:'Anthropic Claude', generic:'brain' },
   { name:'Multi-Agent Systems', generic:'network' }, { name:'AST-Based Analysis', generic:'api' },
   { name:'GitNexus', generic:'network' }, { name:'OpenClaw', generic:'brain' },
   { name:'Hermes Agent', generic:'brain' }, { name:'Browser Use', generic:'network' },
 ]},
 { name:'Backend, Web & Data', items:[
   { name:'FastAPI', logo:'fastapi' }, { name:'Node.js', generic:'api' }, { name:'Express.js', generic:'api' }, { name:'Flask', generic:'api' },
   { name:'REST APIs', generic:'api' }, { name:'Supabase', logo:'supabase' }, { name:'PostgreSQL', generic:'database' },
   { name:'DynamoDB', generic:'database' }, { name:'MongoDB', generic:'database' }, { name:'SQLite', generic:'database' }, { name:'Vector Databases', generic:'database' }, { name:'React Native', generic:'network' }, { name:'Expo', generic:'api' },
 ]},
 { name:'Cloud & DevOps', items:[
   { name:'AWS Lambda', generic:'network' }, { name:'AWS Step Functions', generic:'network' },
   { name:'Amazon API Gateway', generic:'api' }, { name:'Amazon EC2', generic:'network' }, { name:'Amazon S3', generic:'database' }, { name:'AWS IAM', generic:'target' },
   { name:'Docker', generic:'network' }, { name:'Kubernetes', generic:'network' }, { name:'GitHub Actions (CI/CD)', logo:'github' }, { name:'Linux', generic:'api' },
   { name:'Google Cloud', logo:'googlecloud' },
 ]},
 { name:'Tools & Platforms', items:[
   { name:'Git', logo:'git' }, { name:'GitHub', logo:'github' }, { name:'VS Code', logo:'visualstudiocode' },
   { name:'Jupyter', generic:'api' }, { name:'Google Maps', logo:'googlemaps' },
   { name:'Mapbox', generic:'target' }, { name:'Cloudinary', logo:'cloudinary' },
 ]},
];

export const interests = [
 { title:'Agentic developer tools', note:'The pull toward Lazarus — systems that understand a codebase well enough to act on it.' },
 { title:'Computer vision & motion understanding', note:'What the sign-recognition work is built on: reading movement as meaning, frame by frame.' },
 { title:'Cloud AI & backend systems', note:'The infrastructure side of UrbanPulse and VSYK — where a model has to survive real traffic.' },
 { title:'Conversational & speech interfaces', note:'Carried over from the NetKathir internship: making an interface feel like a conversation.' },
 { title:'Explainable & trustworthy AI', note:'Grad-CAM and evidence-first case studies — a model is only useful if you can say why it decided something.' },
];
export const approach = [
 { step:'Understand', body:'Read the problem before the code — what is actually being asked, and what already exists.' },
 { step:'Prototype', body:'Build the smallest version that tests the real risk, not the easiest part first.' },
 { step:'Validate', body:'Check it against evidence — logs, metrics, a second pass — before calling it done.' },
 { step:'Deliver', body:'Ship something documented enough that its limitations are as clear as its results.' },
];
export type Project = { id:string; title:string; category:string; summary:string; tags:string[]; color:string; problem:string; system:string; contribution:string; evidence:string; limitations:string; metric?:{value:string;note:string}; live?:string; links:{label:string;url:string}[]; steps:string[] };
const github='https://github.com/kirankishoreV-07/';
export const projects: Project[] = [
{ id:'lazarus',title:'Lazarus',category:'AGENTIC DEVELOPER TOOLS',summary:'Understand the repository. Evaluate the change. Improve the code.',tags:['Agentic AI','Code intelligence','FastAPI'],color:'#b49af5',steps:['Inspect','Plan','Implement','Validate'],problem:'Generated code is only the beginning. Developers also need to understand what a change affects, how it behaves at runtime, and whether it is ready for review.',system:'Lazarus Doctor connects GitHub, indexes a selected repository and updates its context across files, functions, dependencies, changed symbols and affected paths. The deck describes PR Doctor comparing base and PR branches in isolated runs across CPU, memory, latency, throughput, errors and tests, connecting regressions to likely causes. Codebase chat answers architecture and impact questions. Chat-to-change follows request → affected code → impact → plan → developer approval → isolated implementation → tests and benchmarks → PR. Dependency Doctor proposes validated dependency/security updates with approval gates; its daily cadence is a design specification.',contribution:'My resume describes building the Inspector, Architect, Builder, Deployer and Validator pipeline, log-driven recovery workflows, and an AWS-based architecture. This is team work; individual ownership of every Doctor component is not established.',evidence:'Current Doctor: owner-reported implementation using OpenClaw. Earlier public V2: Gemini-based planning and generation, repository scanning, E2B execution and recovery handling. Separate AWS variant: architecture documentation describes Bedrock and AWS services. These are distinct versions, not one verified deployment.',limitations:'Current Doctor/OpenClaw source was not located in the reviewed public sources. The deck names GitNexus, tree-sitter, LadybugDB, NVIDIA NIM/Nemotron, Docker, FastAPI, Next.js, Redis workers, S3 and Secrets Manager; cuGraph is optional. This is architecture evidence, not verification of each integration. No deployed daily scheduler, benchmark speedup, model capacity, OpenShell/NeMo integration or security guarantee is established. Isolation depends on the actual execution environment.',links:[{label:'Public V2 source',url:github+'LAZARUS_AGENTV2'},{label:'AWS architecture',url:github+'LAZARUS_AWS/blob/master/ARCHITECTURE.md'}]},
{ id:'guardian',title:'Guardian',category:'SOFTWARE SUPPLY CHAIN · BOSCH BGSW FINALIST',summary:'Know what you build. Trust what you ship.',tags:['AI agents','FastAPI','Syft · OSV · Grype'],color:'#e88f8a',metric:{value:'220',note:'automated tests passing · 24 Nov 2026'},steps:['Scan','Investigate','Approve','Validate'],problem:'A pull request can change what an application is built from: a look-alike package, a redirected registry or a tampered lockfile. Reviewers need to know which of those changes matter, why, and whether the proposed fix really works.',system:'Software Supply Chain Guardian compares the base and head commits of a pull request with Syft, OSV and Grype plus its own supply-chain detectors. Rules decide the verdict. Parallel AI Investigators explain the new risks and a Verifier checks their evidence, but AI cannot override the rules. Fixes are computed from advisory ranges and the npm registry. A named person approves the exact patch, and any change to it cancels the approval. The patch then goes to an isolated Docker build, test and rescan, with each step written to a hash-linked SQLite audit trail.',contribution:'Team project for the Bosch BGSW hackathon, where we were finalists. My resume describes the pull request review workflow, the AI investigation and verification steps, approval bound to the exact patch, and the Docker validation checks.',evidence:'The repository records 220 passing tests on 24 November 2026. A live AI investigation of the demo scenario used 3 model calls and about 16K tokens in 43 seconds. ShipLog, a small status board, is the live demo target whose pull requests trigger Guardian.',limitations:'The full fix-and-validate loop targets npm; other ecosystems reach scan and compare only. The attack scenario is harmless and planted by the team. A full approved-fix validation on the sample application was still pending in the reviewed documentation, and Guardian runs on a self-hosted runner, so there is no public live site.',links:[{label:'Source & documentation',url:github+'BGSW-software-supply-chain-guardian'},{label:'ShipLog demo target',url:github+'PIPELINE_CHECK'}]},
{ id:'sign-language',title:'SignLink',category:'ACCESSIBLE AI · SIGN-TO-VOICE',summary:'A sign-to-voice communication workspace designed for busy public places.',tags:['PyTorch','MediaPipe Holistic','Accessible AI'],color:'#79cde8',metric:{value:'94.44%',note:'repository-reported validation · 17/18 clips · six classes'},steps:['Sign','Recognize','Staff response','Speak visibly'],problem:'Deaf and signing visitors can face communication barriers at high-footfall gathering and service areas such as transport hubs, hospitals, civic offices, campuses, banks and public venues. Staff need a clear way to understand a signed request and respond without making the visitor depend on an interpreter for every interaction.',system:'SignLink brings the customer and staff into one shared browser workspace. A customer signs at the communication desk; the recognition pipeline interprets a supported phrase and shows the result, confidence and frame-importance context to staff. Staff can type or dictate a reply, then present it as visible text and spoken audio. Place-aware modes tailor desk context for transport, healthcare, civic services, banking, campuses and venues without changing or overriding the model prediction. The recognition experiment uses MediaPipe Holistic landmarks with a spatial GCN and temporal TCN.',contribution:'We designed and built the SignLink product interface and public-service communication flow shown here. My documented technical work includes the landmark pipeline, variance-based node selection, and the spatial and temporal recognition model.',evidence:'The two screens are our SignLink product UI: a public-access landing and service-location selector, plus the live signing and communication desk. The supporting repository reports 94.44% validation accuracy, or 17/18 clips, across six sentence classes from an 86-video dataset. The newer SignLink app runs two checkpoints that together cover 14 distinct sentences, with staff confirming each result.',limitations:'This is a prototype and small six-class validation experiment, not evidence of deployment in public facilities, unseen-signer generalization or unrestricted sign-to-text translation. Recognition is limited to supported phrases. The interface is designed to help staff communicate; it should not make medical, financial or service decisions for the customer.',links:[{label:'SignLink app source',url:github+'Continous_Sign'},{label:'Code & experiment',url:github+'Continuous-Sign-Language-Recognition'},{label:'Original demo video',url:github+'Continuous-Sign-Language-Recognition/blob/main/Demo.mp4'}]},
{ id:'claimlens',title:'ClaimLens',category:'APPLIED AI · EXPENSE CHECKING',summary:'Every expense claim decided, with the rule that decided it.',tags:['LLM extraction','PostgreSQL','Human review'],color:'#ff9a72',metric:{value:'91.9%',note:'decision accuracy · 34 of 37 sealed test claims'},live:'https://claimlens-j64n.onrender.com',steps:['Read','Verify','Decide','Prove'],problem:'Finance teams check bills by hand, and the cost sits in the messy cases: missing details, duplicates and claims that break policy. A decision is only useful if it names the rule behind it and the next step.',system:'ClaimLens reads a bill as text or PDF with two readers, a deterministic parser and an LLM. Every value must be printed on the bill, and when the readers disagree the claim goes to a person. The company policy runs as code, in order. PostgreSQL blocks duplicates and enforces the daily meal cap, and each decision is stored with its audit record in one transaction. The answer is approve, reject or needs more info, with the rule number and a one-line reason.',contribution:'Built for the ValueHealth AI/ML hackathon, Track A, as Team 27. The public repository history is under my account.',evidence:'On a sealed set of 37 claims, 14 of them in unseen bill layouts, ClaimLens decided 34 correctly with 1 false approval and closed 84% automatically. The same LLM judging claims by itself reached 43.2% with 20 false approvals. The live demo is public.',limitations:'All claims are synthetic and the test set is small. The live demo uses cached model readings for its samples. It runs on free hosting, so the first visit can take about a minute to wake up.',links:[{label:'Source & evaluation',url:github+'27_ClaimLens_Expense_Claim_Checker'}]},
{ id:'urbanpulse',title:'UrbanPulse',category:'MULTIMODAL AI · CIVIC SYSTEMS',summary:'Turning civic reports into clearer priorities.',tags:['Computer vision','NLP','Geospatial'],color:'#9ebc9b',steps:['Report','Understand','Prioritize','Map'],problem:'Civic teams need to connect scattered reports, image evidence and location context to decide which issues deserve attention first.',system:'The resume describes a multimodal platform combining computer vision, urgency/sentiment analysis, geospatial prioritization, and mobile/cloud integration. A CNN with Grad-CAM validates issue photos, DistilBERT scores urgency from text and voice, and a scraper collects issues from social platforms. Image, urgency, location and social signals feed a priority score, and a Kalman filter forecasts severity on heatmaps and an admin dashboard.',contribution:'As part of a five-member team, my resume describes building the AI verification layer, the priority scoring and the Kalman-filter severity forecast.',evidence:'Related CIVIC-REZO repositories contain a mobile frontend, image-analysis integration, DistilBERT emotion-service files, location-priority logic and heatmap services. They provide related implementation evidence, not proof of every later UrbanPulse capability.',limitations:'The related code and resume use different scoring formulas, so no combined set of weights is presented here. Voice input, forecasting, social ingestion and explainability remain resume-reported. No municipal adoption, forecasting accuracy or resolved-issue count is established. The visual is an illustrative example.',links:[{label:'Related frontend',url:github+'CIVIC-REZO-Frontend'},{label:'Related backend',url:github+'CIVIC-REZO-Backend'}]},
{ id:'fraudlens',title:'FraudLens',category:'AGENTIC AI · TELECOM FRAUD',summary:'From scattered fraud reports to the gang behind them.',tags:['LangGraph','Graph analysis','Local LLM'],color:'#8fb4ff',metric:{value:'96.6%',note:'of scam SIMs caught · 261 synthetic reports'},steps:['Report','Link','Examine','Brief'],problem:'Scam gangs rotate SIM cards but reuse payment IDs, links and scripts. Counting complaints per number is slow, and caller-ID spoofing makes innocent people look guilty.',system:'FraudLens extracts phone numbers, UPI IDs and links from each report and joins them in a streaming graph, so a new SIM can be tied to a known gang. Simulated network evidence and a SIP caller-ID check separate gang numbers from spoofed victims. Clear cases follow rules. Unclear ones go to a four-agent LangGraph court of Investigator, Prosecutor, Defender and Judge, followed by a Rule Checker and human review. Officers get a briefing and a takedown packet with reasons.',contribution:'Published in my public repository, covering clue extraction, the gang graph, the rule engine, the agent court, the evaluation and the officer dashboard.',evidence:'Replayed over 261 synthetic reports, the full rule set caught 96.6% of scam SIMs, 95.5% of them on the first report, with no innocent numbers blocked. Counting three or more complaints caught 37.5%.',limitations:'All data is synthetic and network signals are simulated, so these results do not describe real operator traffic. The four-agent court was not fully evaluated. One fully forged call in the test data stays undetectable.',links:[{label:'Source & results',url:github+'FraudLens'}]},
{ id:'vsyk',title:'VSYK Chits',category:'FULL-STACK MOBILE · OPERATIONS',summary:'One platform for members, auctions, and administration.',tags:['React Native','Supabase','TypeScript'],color:'#dec097',live:'https://vsyk-web.vercel.app',steps:['Members','Installments','Auctions','Administration'],problem:'Members and administrators need a coherent way to navigate groups, installments, auction activity and operational records.',system:'The repository describes Expo/React Native member and admin experiences with group browsing, transaction history, live auctions, wallet/payment flows, customer administration, settlements and reporting. Express, Supabase Auth/PostgreSQL/Realtime, Razorpay, TanStack Query and Zustand underpin the stack, with English/Tamil localization. A public Next.js website now carries the marketing pages and a browser portal for members, staff and administrators.',contribution:'Selected full-stack project from my public repository. Individual component authorship is not documented here; repository ownership is not presented as sole authorship.',evidence:'Source and architecture documentation describe the feature surface. The customer-detail feature audit distinguishes implemented, partial and TODO areas; feature listings alone do not establish end-to-end completion.',limitations:'The audit may reflect an earlier state. No production completeness, real users, payment volume, app-store release or financial compliance is claimed. The portfolio diagram uses no customer or payment data.',links:[{label:'Application source',url:github+'VSYK_APP'},{label:'Website source',url:github+'VSYK_WEB'},{label:'Feature audit',url:github+'VSYK_APP/blob/main/docs/architecture/FEATURE_AUDIT.md'}]},
{ id:'joulet',title:'Joulet',category:'ENERGY SYSTEMS · CRYPTOGRAPHY',summary:'Verifying energy data before it becomes on-chain value.',tags:['Python','Solidity','Zero-knowledge proofs'],color:'#e2bf6f',steps:['Simulate','Sign','Verify','Record'],problem:'Before energy readings become blockchain records, a verification pipeline needs to check their origin, plausibility and freshness.',system:'Modelica solar readings become ECDSA-signed packets. Three oracle nodes check signatures, capacity, solar hours, rate of change, weather corroboration and replay nonces before consensus and batching. Flask/Python, Redis, Solidity/Hardhat, Merkle proofs and ZoKrates-based capacity proofs support the prototype and dashboard.',contribution:'The team README explicitly credits Kiran Kishore V with Phase 2 signing, Phase 3 oracle work and Phase 6 zero-knowledge proofs. Other phases are team contributions.',evidence:'The public repository documents a simulation-backed pipeline and local Hardhat environment. Oracle source provides implementation evidence for the validation checks.',limitations:'A capacity-bound ZK circuit does not prove all physical laws or real sensor truth. Readings are simulated; prototype carbon NFTs are not certified tradable credits. The README’s transaction-reduction claim is omitted because a documented comparison was not established.',links:[{label:'Team source & credits',url:github+'Joulet'},{label:'Oracle implementation',url:github+'Joulet/blob/main/oracle/oracle_node.py'}]}
];

export type Build = { title:string; context:string; note:string; tags:string[]; source:string; live?:string };
export const moreBuilds: Build[] = [
 { title:'Twiggy Genie', context:'India AI Open · Round 2', note:'Order food from any AI assistant over MCP. The model can suggest, but only code can place an order, and allergens are re-checked at every step.', tags:['MCP server','TypeScript','LLM guardrails'], source:github+'INDIA-OPENS2027' },
 { title:'Plastic-Waste Collection Robot', context:'Reinforcement learning · Robotics', note:'A Q-learning agent chooses to seek, patrol or return. On a real rover it collected 26 of 30 bottles across 10 trials.', tags:['Q-learning','ROS 2','Nav2'], source:github+'Sem7-RL' },
 { title:'Chest X-ray RAG', context:'Medical imaging · Academic prototype', note:'Finds similar past cases on-device and writes a cited, non-diagnostic summary, or abstains when the evidence is weak.', tags:['BiomedCLIP','Qdrant','Ollama'], source:github+'MIP-S7' },
 { title:'Hydrogen Microgrid Optimiser', context:'Energy systems', note:'Forecasts weather, sizes battery and hydrogen storage across cost, emissions and grid use, then ranks the designs.', tags:['LSTM','NSGA-II','TOPSIS'], source:github+'Hydrogen-energy-Optimisation' },
 { title:'CareerAI Advisor', context:'Web application', note:'An AI career companion with sign-in and personalised guidance, built with Google Cloud AI.', tags:['TypeScript','Google Cloud'], source:github+'CareerAdv', live:'https://career-adv.vercel.app' },
 { title:'The Reconciler', context:'Data matching', note:'Matches records across two messy registers in about 8 seconds, with an out-of-fold F1 of 0.973.', tags:['Python','Entity matching'], source:github+'Solvendo' },
 { title:'Ark Outreach Coach', context:'Chrome extension', note:'Extends Ark Abroad’s LinkedIn outreach tool with an explained priority score, checked drafts and follow-up reminders.', tags:['JavaScript','On-device AI','AHP'], source:github+'ARKABROAD' },
];

export type Credential = {
  id: string; title: string; code?: string; issuer: string; issued: string; expires?: string;
  score?: { value: number; max: number }; credentialId?: string; summary: string; skills: string[];
  result?: string; resultDetail?: string; preview?: boolean;
  badge: string; color: string; verify: { label: string; url: string }; certificate?: string;
};
export const credentials: Credential[] = [
 { id:'microsoft-integrated-agent', title:'Develop an agent with integrated tools', issuer:'Microsoft Applied Skills', issued:'2026-11-14',
   credentialId:'4E2DF672628390B9', result:'Earned', resultDetail:'applied skills credential', preview:true,
   summary:'Earned the Microsoft Applied Skills credential for developing an agent with integrated tools.',
   skills:['AI agents','Tool integration'], badge:'/assets/credentials/microsoft-integrated-agent.png', color:'#75b9ef',
   verify:{label:'Verify on Microsoft Learn',url:'https://learn.microsoft.com/en-us/users/kirankishorevenkatesan-3096/credentials/applied-skill/develop-an-agent-with-integrated-tools'},
   certificate:'/assets/credentials/microsoft-integrated-agent-certificate.pdf' },
 { id:'hugging-face-agents', title:'Hugging Face Agents Course', issuer:'Hugging Face', issued:'2026-11-13',
   result:'Completed', resultDetail:'agents course', preview:true,
   summary:'Successfully completed the Hugging Face Agents Course and received its Certificate of Excellence.',
   skills:['AI agents','Agent workflows'], badge:'/assets/credentials/hugging-face-agents-certificate.webp', color:'#ffd34f',
   verify:{label:'View certificate',url:'/assets/credentials/hugging-face-agents-certificate.webp'} },
 { id:'aws-ai-practitioner', title:'AWS Certified AI Practitioner', code:'AIF-C01', issuer:'Amazon Web Services', issued:'2026-09-26', expires:'2029-09-26',
   score:{value:1000,max:1000}, credentialId:'593718b8458d4f35ace51a4db32d6080',
   summary:'AI, ML and generative AI concepts on AWS: choosing the right technique for a use case, applying foundation models, and using AI responsibly and securely.',
   skills:['Generative AI','Foundation models','Responsible AI','AI security & governance'],
   badge:'/assets/credentials/aws-ai-practitioner.webp', color:'#7fd3c7',
   verify:{label:'Verify on Credly',url:'https://www.credly.com/badges/eedd31e6-fcfb-464d-85fa-26ec5571b8df/public_url'},
   certificate:'/assets/credentials/aws-ai-practitioner-certificate.pdf' },
 { id:'aws-cloud-practitioner', title:'AWS Certified Cloud Practitioner', code:'CLF-C02', issuer:'Amazon Web Services', issued:'2026-09-29', expires:'2029-09-29',
   score:{value:925,max:1000}, credentialId:'bce53ad02587422ea091143989fe66bd',
   summary:'Foundational AWS fluency: cloud concepts, security and compliance, core services and architecture, and pricing and support models.',
   skills:['Cloud concepts','Security & compliance','Core AWS services','Billing & pricing'],
   badge:'/assets/credentials/aws-cloud-practitioner.webp', color:'#f2b45c',
   verify:{label:'Verify on Credly',url:'https://www.credly.com/badges/0b626870-1608-49a7-a3f2-e3c85dc56bd8/public_url'},
   certificate:'/assets/credentials/aws-cloud-practitioner-certificate.pdf' },
 { id:'cyfrin-blockchain-basics', title:'Blockchain Basics', issuer:'Cyfrin Updraft', issued:'2026-02-11',
   credentialId:'XORURP7VTYW2',
   summary:'Completed every lesson of the Blockchain Basics course and passed its proficiency exam: how blockchains work, smart contracts, on-chain transactions, decentralization and scalability.',
   skills:['Blockchain fundamentals','Smart contracts','On-chain transactions'],
   badge:'/assets/credentials/cyfrin-blockchain-basics.webp', color:'#a99cff',
   verify:{label:'Verify on Cyfrin',url:'https://profiles.cyfrin.io/u/kirankishore07/achievements/blockchain-basics'} },
];
