// Job openings: pure data (no JSX / icons) so the Node server, the route tests and the Vercel-config check can read the
// same list the pages render. A job id here is the ONLY thing that makes /careers/job-openings/:id answer 200;
// any other id is a real 404. When you add or remove a job, also add or remove its exact rewrite in vercel.json
// (`npm run test:routes` fails if they disagree).

export const APPLY_EMAIL = "tech@diyprefab.com";
// Each job: card fields + detail (shown when the card is opened).
// detail: { type, experience, about, sections: [{ h, pts: [] }], note }.  "Apply Now" opens Gmail / the mail app addressed to APPLY_EMAIL.
export const JOBS = [
  {
    id: 1, title: "Backend Engineer", category: "Engineer", company: "DIY PreFab", location: "Udaipur, India", postedOn: "02/11/2026", vacancies: 3,
    detail: {
      role: "Backend & AI Integration Engineer",
      type: "Full-time, on-site (Udaipur)", experience: "2\u20135 years",
      about: "You will build the backend systems and AI pipelines that power DIYPREFAB \u2014 from structural engineering computation and standards-authority compliance to AI-driven drawing extraction, RAG retrieval and copilot tooling. This is a deeply technical role where your code directly drives engineering calculations, STAAD model generation, and procurement automation.",
      sections: [
        { h: "What you will work on", pts: [
          "Canonical building model APIs: schema versioning, revision graphs and dependency-based recomputation",
          "Standards Authority Engine: rule compilation, hybrid retrieval (structured + vector), code-compliance verification",
          "STAAD model generation pipeline: frame geometry, load combinations, member specs and OpenSTAAD integration",
          "AI drawing extraction: VLM-based classification, geometry extraction, coordinate system resolution",
          "Engineering copilot backend: tool routing, context-aware actions and audit trails",
          "Wind, seismic and structural compute modules (IS 875, IS 1893 and related Indian standards)",
          "Procurement backend: vendor matching, RFQ orchestration, bid lifecycle and payment settlement"] },
        { h: "Must have", pts: [
          "Strong Python or Node.js backend skills \u2014 you can design a service, write it, deploy it",
          "Experience with at least one of: LLM/VLM integration, RAG pipelines, vector databases, or ML model serving",
          "Solid understanding of relational databases, data modelling and API design",
          "Comfort reading and implementing domain-specific logic (engineering formulas, standards clauses, computation pipelines)",
          "Git, automated testing and basic DevOps (Docker, CI/CD)"] },
        { h: "Nice to have", pts: [
          "Structural engineering or civil engineering background (even a B.Tech with exposure)",
          "Experience with STAAD, OpenSTAAD, or any structural analysis software",
          "Exposure to Indian construction standards (IS 800, IS 875, IS 1893)",
          "Experience building multi-tenant SaaS platforms or marketplace backends",
          "Familiarity with Supabase, LangChain, or similar AI application frameworks"] },
        { h: "Why join DIYVA", pts: [
          "Early-stage product \u2014 your code ships to production, not a backlog",
          "AI-first construction platform solving a real industry problem in India\u2019s PEB sector",
          "Small, focused team in Udaipur \u2014 low cost of living, high ownership",
          "Direct exposure to structural engineering, procurement and AI \u2014 not a typical CRUD shop"] },
      ],
    },
  },
  {
    id: 2, title: "DevOps Engineer", category: "Engineer", company: "DIY PreFab", location: "Udaipur, India", postedOn: "02/11/2026", vacancies: 1,
    detail: {
      role: "DevOps Engineer",
      type: "Full-time", experience: "2\u20133 years",
      about: "We are looking for a DevOps Engineer to build and run the cloud infrastructure and delivery pipelines behind DIYPREFAB, working closely with developers to improve deployment speed, reliability and cost.",
      sections: [
        { h: "Experience & cloud", pts: [
          "2\u20133 years of hands-on DevOps or cloud infrastructure experience in a production environment",
          "Strong working knowledge of Terraform: writing reusable modules, managing remote state and provisioning infrastructure across environments",
          "Hands-on experience with AWS (EC2, VPC, IAM, S3, RDS, EKS, CloudWatch) and GCP (Compute Engine, GKE, Cloud SQL, IAM, Cloud Storage)"] },
        { h: "Containers & delivery", pts: [
          "Docker: optimized Dockerfiles, multi-stage builds and container registries (ECR, Artifact Registry)",
          "Kubernetes: deploying and running workloads, Helm charts, autoscaling, ingress, ConfigMaps and Secrets, and troubleshooting pods",
          "Builds and maintains CI/CD pipelines with GitHub Actions, GitLab CI or Jenkins for automated build, test and deploy"] },
        { h: "Reliability & security", pts: [
          "Sets up monitoring, logging and alerting with tools such as Prometheus, Grafana, ELK/Loki or CloudWatch, and joins incident response",
          "Follows security best practices: least-privilege IAM, secrets management (Vault, AWS Secrets Manager, GCP Secret Manager) and network security"] },
        { h: "Scripting & teamwork", pts: [
          "Scripts and automates with Bash or Python; comfortable with Linux administration and networking basics (DNS, load balancers, TCP/IP)",
          "Good communication and teamwork; works closely with developers to improve deployment speed, reliability and cost"] },
      ],
    },
  },
  {
    id: 3, title: "Quality Analysis and Control Engineer", category: "Engineer", company: "DIY PreFab", location: "Project Site, India", postedOn: "02/11/2026", vacancies: 1,
    detail: {
      role: "QA/QC PEB Engineer",
      type: "Full-time, immediate joining at project site", experience: "3\u20138 years in PEB / structural steel",
      about: "We are looking for a QA/QC PEB Engineer to own inspection and quality control of pre-engineered building structures at our project sites across India.",
      sections: [
        { h: "Requirements", pts: [
          "ASNT Level-2 certification (mandatory)",
          "Diploma / B.Tech in Mechanical or Civil Engineering",
          "3\u20138 years of experience in PEB / structural steel",
          "Immediate joining at project site in India"] },
        { h: "Key responsibilities", pts: [
          "NDT Inspection: perform UT, MT and PT; ensure weld integrity",
          "Weld Quality Control: monitor welding as per WPS / PQR",
          "PEB Structure Inspection: check alignment and dimensions as per IS codes",
          "Quality Documentation: prepare inspection reports and quality records",
          "Coordination: work with project engineers, fabrication teams and client inspectors; support audits"] },
      ],
    },
  },
  {
    id: 4, title: "Frontend Developer Intern", category: "Engineer", company: "DIY PreFab", location: "Udaipur, India", postedOn: "04/12/2026", vacancies: 1,
    detail: {
      role: "Frontend Developer Intern",
      type: "Internship, on-site (Udaipur)", experience: "Final year / recent graduate",
      about: "You will own the frontend layer of DIYPREFAB \u2014 translating complex engineering and procurement workflows into clean, fast, accessible interfaces. You will work closely with backend and 3D engineers to build everything from drawing viewers and structural dashboards to vendor portals and mobile-ready procurement UIs.",
      sections: [
        { h: "What you will work on", pts: [
          "Engineering drawing viewer with sheet navigation, extraction overlays and annotation controls",
          "Project workflow dashboard with progress states, conflict resolution and revision history",
          "Client and vendor onboarding flows, qualification forms and document upload UIs",
          "Responsive vendor portal: opportunity discovery, bid submission, auction participation and order tracking",
          "Design-system components, accessibility and cross-browser consistency"] },
        { h: "Must have", pts: [
          "Strong React / Next.js with TypeScript \u2014 component architecture, state management, performance tuning",
          "Solid CSS / Tailwind skills \u2014 you can match a design without pixel-level hand-holding",
          "Experience consuming REST or GraphQL APIs and handling loading, error and empty states cleanly",
          "Git workflow, code review habits and basic testing (unit + integration)"] },
        { h: "Nice to have", pts: [
          "Experience with WebGL, Three.js, Canvas or any 2D/3D rendering in the browser",
          "Exposure to construction-tech, ERP or B2B SaaS interfaces",
          "Animation, motion design or data visualisation skills (D3, Recharts, etc.)",
          "Figma-to-code workflow experience"] },
      ],
    },
  },
];

export const getJob = (id) => JOBS.find((j) => String(j.id) === String(id));

export const JOB_IDS = JOBS.map((j) => String(j.id));
