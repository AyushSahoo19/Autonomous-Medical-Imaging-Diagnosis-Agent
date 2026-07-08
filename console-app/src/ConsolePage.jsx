import React, { useState } from 'react';
import ProgressPage from './ProgressPage';

export default function ConsolePage() {
  const [activePage, setActivePage] = useState('console');
  
  const toggleAccordion = (e) => {
    const el = e.currentTarget.parentElement;
    el.classList.toggle('open');
  };

  return (
    <>
      
<div className="topbar">
  <div className="wrap">
    <span className="brand"><span className="status-dot"></span>PS<b>·05</b> / IMAGING-DX-AGENT</span>
    <div className="pagetabs">
      <button className={`pagetab ${activePage === 'console' ? 'active' : ''}`} onClick={() => setActivePage('console')}>Console</button>
      <button className={`pagetab ${activePage === 'brief' ? 'active' : ''}`} onClick={() => setActivePage('brief')}>Project Brief</button>
      <button className={`pagetab ${activePage === 'roadmap' ? 'active' : ''}`} onClick={() => setActivePage('roadmap')}>Roadmap</button>
      <button className={`pagetab ${activePage === 'progress' ? 'active' : ''}`} onClick={() => setActivePage('progress')}>Progress & Plan</button>
    </div>
    <nav className="topnav">
      <a href="#approach">Approach</a>
      <a href="#arch">Architecture</a>
      <a href="#blueprint">Blueprint</a>
      <a href="#agents">Agents</a>
      <a href="#patterns">Patterns</a>
      <a href="#stack">Stack</a>
      <a href="#phases">Phases</a>
      <a href="#evals">Evals</a>
      <a href="#repos">Repos</a>
      <a href="#reliability">Reliability</a>
    </nav>
  </div>
</div>


<main id="page-console" className={`page ${activePage === 'console' ? 'active' : ''}`}>


<header className="hero">
  <div className="wrap">
    <div className="hero-grid">
      <div>
        <span className="tag"><span className="status-dot" style={{animation: 'none'}}></span>RSNA Pneumonia Detection Challenge · 24 GB VRAM budget · fully local</span>
        <h1><span className="lo">Autonomous</span><br />Medical Imaging<br /><span className="hi">Diagnosis Agent</span></h1>
        <p className="sub">A build console for an <b>agentic chest-X-ray pipeline</b>: detect &amp; localize pneumonia, explain it with Grad-CAM, ground every recommendation in retrieved evidence, verify before a clinician approves. This page is the single source of truth — <b>thinking approach, architecture, phased plan, evaluation ecosystem, and vetted open-source repos.</b></p>
        <div className="hero-cta">
          <a className="btn primary" href="#phases">Open the build plan</a>
          <a className="btn" href="#arch">See the architecture</a>
        </div>
      </div>
      <div className="plate" aria-hidden="true">
        <span className="corner a"></span><span className="corner b"></span><span className="corner c"></span><span className="corner d"></span>
        <div className="ribs"></div><div className="lungL"></div><div className="lungR"></div>
        <div className="heat"></div><div className="bbox"></div>
        <div className="scanline"></div>
        <div className="hud tl">VIEW · PA<br />ID · 00042</div>
        <div className="hud tr">AGE 61 · M<br />1024×1024</div>
        <div className="hud bl">GRAD-CAM · ON<br />IoU 0.71</div>
        <div className="hud br">STATUS · AWAIT<br />HITL APPROVAL</div>
      </div>
    </div>

    <div className="stats">
      <div className="stat"><div className="n">10</div><div className="l">Pipeline nodes</div></div>
      <div className="stat"><div className="n">4+3</div><div className="l">Reasoning agents</div></div>
      <div className="stat"><div className="n">8</div><div className="l">Build phases</div></div>
      <div className="stat"><div className="n">6</div><div className="l">Metric layers</div></div>
    </div>
  </div>
</header>


<section id="approach">
  <div className="wrap">
    <div className="sec-head"><span className="sec-num">01 /</span><h2>The thinking approach</h2></div>
    <p className="sec-lead">Before a single model is trained, decide what kind of system this is. This is <b>not</b> a Kaggle leaderboard sprint — it is a clinical decision-support system where a false negative is the expensive failure mode and where every claim must be traceable. Three commitments shape every downstream choice.</p>
    <div className="divider"></div>
    <div className="think">
      <div className="card">
        <div className="k">Commitment 01</div>
        <h3>Vision is a tool, not the agent</h3>
        <p>The detector (classification + bounding box) and Grad-CAM are deterministic tools with strict I/O schemas. The LLM never computes a probability or a coordinate — it <em>reasons over</em> tool outputs. If correctness matters, the language model must not be the thing computing it.</p>
        <div className="q">"LLMs are CPUs. Agents are processes. The framework is the OS."</div>
      </div>
      <div className="card">
        <div className="k">Commitment 02</div>
        <h3>Recall-first, then calibrate</h3>
        <p>Optimize the operating point for high recall (minimize missed pneumonia), then attach a calibrated confidence so the verifier and clinician know exactly how much to trust each read. Uncertainty is a first-class output, not an afterthought.</p>
        <div className="q">"A confident wrong answer is worse than an honest uncertain one."</div>
      </div>
      <div className="card">
        <div className="k">Commitment 03</div>
        <h3>Every claim is grounded &amp; gated</h3>
        <p>Diagnosis reasoning is grounded in ATS/IDSA guidelines + literature via RAG; a Verifier agent checks evidence-answer consistency and calibration; a human approves. Three independent gates before anything is "final."</p>
        <div className="q">"Reflection isn't for intelligence. It's for risk reduction."</div>
      </div>
    </div>

    <div className="callout">
      <b>Scoping guardrail</b>
      Multi-agent is an architectural pattern, not a default — it adds cost and latency. We use it here specifically because the work exceeds one role and one context window (perception → reasoning → retrieval → verification → oversight), and because a regulated domain demands an auditable trace of <em>every</em> decision. Anywhere a single tool call suffices, we do not spawn an agent.
    </div>
  </div>
</section>


<section id="arch">
  <div className="wrap">
    <div className="sec-head"><span className="sec-num">02 /</span><h2>System architecture</h2></div>
    <p className="sec-lead">An <b>orchestrator–specialist</b> topology on LangGraph: a supervisor holds shared state, routes to specialist nodes, and enforces the human checkpoint. Perception is fast and deterministic; reasoning is agentic and grounded; oversight is mandatory. State is checkpointed so any run can be paused, inspected, and resumed — the audit trail a clinical system needs.</p>
    <div className="divider"></div>

    <div className="arch">
      <div className="arch-lane">
        <div className="lane-label">Input<span className="lx">RAW DATA</span></div>
        <div className="lane-nodes">
          <div className="node"><span className="nid">IN</span><h4>Chest X-ray + Metadata</h4><p>DICOM/PNG frontal view (PA/AP) with Age · Sex · View Position.</p><span className="tag2">pydicom · SimpleITK</span></div>
        </div>
      </div>
      <div className="arch-lane">
        <div className="lane-label">AI Perception<span className="lx">DETERMINISTIC</span></div>
        <div className="lane-nodes">
          <div className="node"><span className="nid">N1</span><h4>Preprocessing Agent</h4><p>Validate → resize → CLAHE normalize → augment. Rejects malformed/lateral views.</p><span className="tag2">OpenCV · MONAI · Albumentations</span></div>
          <div className="node"><span className="nid">N2</span><h4>Analysis Agent</h4><p>Classifier (ViT/CNN) for Normal/Opacity/Other + detector for bounding boxes.</p><span className="tag2">timm · YOLOv11 · MMDetection</span></div>
        </div>
      </div>
      <div className="arch-lane">
        <div className="lane-label">Agentic Intel<span className="lx">REASONING</span></div>
        <div className="lane-nodes">
          <div className="node"><span className="nid">N3</span><h4>Explainability Agent</h4><p>Grad-CAM / Grad-CAM++ heatmap over the classifier's decision.</p><span className="tag2">pytorch-grad-cam</span></div>
          <div className="node"><span className="nid">N4</span><h4>Metadata Agent</h4><p>Turns demographics into risk priors (age, sex) fed to reasoning.</p><span className="tag2">rules + prompt</span></div>
          <div className="node"><span className="nid">N5</span><h4>Clinical Reasoning Team</h4><p>Diagnosis · Evidence · Verifier · Report agents coordinated on the graph.</p><span className="tag2">LangGraph supervisor</span></div>
        </div>
      </div>
      <div className="arch-lane">
        <div className="lane-label">Knowledge + Verify<span className="lx">GROUNDING</span></div>
        <div className="lane-nodes">
          <div className="node"><span className="nid">N6</span><h4>Medical RAG Agent</h4><p>Retrieves from ATS/IDSA guidelines + Semantic Scholar over a FAISS index.</p><span className="tag2">FAISS · BGE · LangChain</span></div>
          <div className="node verify"><span className="nid">N7</span><h4>Verification Agent</h4><p>Evidence–answer consistency + confidence calibration (ECE). Can send back to N5.</p><span className="tag2">Reflection loop</span></div>
        </div>
      </div>
      <div className="arch-lane">
        <div className="lane-label">Human Oversight<span className="lx">GATE</span></div>
        <div className="lane-nodes">
          <div className="node hitl"><span className="nid">N9</span><h4>Human-in-the-Loop</h4><p>Clinician reviews heatmap + evidence, then Approve or Revise. Graph interrupt.</p><span className="tag2">LangGraph interrupt()</span></div>
          <div className="node"><span className="nid">N10</span><h4>Final Diagnostic Report</h4><p>Class · box · Grad-CAM · confidence · cited recommendation · approval status.</p><span className="tag2">Streamlit + PDF</span></div>
        </div>
      </div>
    </div>
    <div className="flow-note" style={{marginTop: '12px', border: '1px solid var(--line)', borderRadius: '6px'}}>
      FLOW · <b>IN</b> → N1 → N2 → {"{ N3 ‖ N4 }"} → <b>N5</b> ⇄ N6 ⇄ N7 <span style={{color: 'var(--amber)'}}>(reflection loop until consistent)</span> → <b>N9</b> gate → N10. Supervisor owns shared state; N7→N5 back-edge is the self-correction path.
    </div>
  </div>
</section>


<section id="blueprint">
  <div className="wrap">
    <div className="sec-head"><span className="sec-num">02·B /</span><h2>Architecture blueprint — layer by layer</h2></div>
    <p className="sec-lead">The full system as a set of swimlanes, faithful to the reference diagram: data flows top-to-bottom through <b>Input → AI Perception → Agentic Intelligence → Knowledge &amp; Verification → Human Oversight → Report</b>, then out to Evaluation. Each numbered node maps to the pipeline. Below the map, every layer expands into its component-level internals, workflow, and I/O contract.</p>

    <div className="bp-legend">
      <span className="lg"><span className="sw input"></span>Input</span>
      <span className="lg"><span className="sw perc"></span>AI Perception</span>
      <span className="lg"><span className="sw agent"></span>Agentic Intelligence</span>
      <span className="lg"><span className="sw rag"></span>Knowledge / RAG</span>
      <span className="lg"><span className="sw verify"></span>Verification</span>
      <span className="lg"><span className="sw human"></span>Human Oversight</span>
      <span className="lg"><span className="sw report"></span>Report</span>
    </div>

    
    <div className="swim">
      <div className="swim-row">
        <div className="swim-lbl"><span className="t">Input Data</span><span className="s">multimodal</span></div>
        <div className="swim-cells">
          <div className="cell input"><span className="cid">IN</span><h4>Chest X-ray + Metadata</h4><div className="sub">DICOM · PNG · NIfTI</div>
            <ul><li>Frontal view (PA / AP)</li><li>Age · Sex · View Position</li><li>Optional: vitals, CBC, CRP, priors</li></ul>
            <div className="flowtag">OUT → <b>N1</b></div></div>
          <div className="cell input"><span className="cid">◱</span><h4>Hospital Integration</h4><div className="sub">PACS · RIS · HL7 · FHIR</div>
            <ul><li>Streaming + batch ingest</li><li>DICOM tag extraction</li><li>Quality &amp; corruption checks</li></ul>
            <div className="flowtag">feeds metadata bus</div></div>
        </div>
      </div>

      <div className="swim-row">
        <div className="swim-lbl"><span className="t">AI Perception</span><span className="s">deterministic</span></div>
        <div className="swim-cells">
          <div className="cell perc"><span className="cid">1</span><h4>Image Preprocessing Agent</h4><div className="sub">validate · resize · normalize · augment</div>
            <ul><li>Orientation + quality gate</li><li>CLAHE · normalization</li><li>Lung segmentation, artifact removal</li></ul>
            <div className="flowtag">OUT → <b>N2</b></div></div>
          <div className="cell perc"><span className="cid">2</span><h4>Chest X-ray Analysis Agent</h4><div className="sub">CNN / ViT</div>
            <ul><li>Classification: Normal / Opacity / Other</li><li>Lesion detection (boxes + scores)</li><li>Uncertainty + feature maps</li></ul>
            <div className="flowtag">OUT → <b>N3 ‖ N4 → N5</b></div></div>
        </div>
      </div>

      <div className="swim-row">
        <div className="swim-lbl"><span className="t">Agentic Intelligence</span><span className="s">reasoning</span></div>
        <div className="swim-cells">
          <div className="cell agent"><span className="cid">3</span><h4>Explainability Agent</h4><div className="sub">Grad-CAM++</div>
            <ul><li>Heatmap over decision</li><li>CAM–box IoU alignment</li></ul>
            <div className="flowtag">OUT → <b>N5</b> + report</div></div>
          <div className="cell agent"><span className="cid">4</span><h4>Patient Metadata Agent</h4><div className="sub">tabular fusion</div>
            <ul><li>Demographics → risk priors</li><li>Cross-attention fusion</li></ul>
            <div className="flowtag">OUT → <b>N5</b></div></div>
          <div className="cell agent"><span className="cid">5</span><h4>Multi-Agent Clinical Reasoning</h4><div className="sub">LangGraph / CrewAI</div>
            <ul><li>Diagnosis · Evidence · Verifier · Report</li><li>Supervisor holds shared state</li></ul>
            <div className="flowtag">⇄ <b>N6</b> · ⇄ <b>N7</b> · → <b>N9</b></div></div>
        </div>
      </div>

      <div className="swim-row">
        <div className="swim-lbl"><span className="t">Knowledge &amp; Verification</span><span className="s">grounding</span></div>
        <div className="swim-cells">
          <div className="cell rag"><span className="cid">6</span><h4>Medical RAG Agent</h4><div className="sub">ATS/IDSA · Semantic Scholar · FAISS</div>
            <ul><li>Hybrid retrieval (BM25 + dense)</li><li>Cross-encoder rerank</li><li>Citations + confidence</li></ul>
            <div className="flowtag">⇄ <b>N5</b> (evidence)</div></div>
          <div className="cell verify"><span className="cid">7</span><h4>Clinical Verification Agent</h4><div className="sub">evidence validation + calibration</div>
            <ul><li>Evidence–answer consistency</li><li>ECE / temperature scaling</li><li>Contradiction detection</li></ul>
            <div className="flowtag">pass → <b>N9</b> · revise → <b>N5</b></div></div>
        </div>
      </div>

      <div className="swim-row">
        <div className="swim-lbl"><span className="t">Human Oversight</span><span className="s">mandatory gate</span></div>
        <div className="swim-cells">
          <div className="cell human"><span className="cid">9</span><h4>Human-in-the-Loop Approval</h4><div className="sub">radiologist dashboard</div>
            <ul><li>Review heatmap · boxes · evidence</li><li>Approve / Revise / Reject</li><li>Feedback loop + audit trail</li></ul>
            <div className="flowtag">approve → <b>N10</b> · revise → <b>N5</b></div></div>
        </div>
      </div>

      <div className="swim-row">
        <div className="swim-lbl"><span className="t">Report</span><span className="s">output</span></div>
        <div className="swim-cells">
          <div className="cell report"><span className="cid">10</span><h4>Final Diagnostic Report</h4><div className="sub">PDF · JSON · FHIR · HL7</div>
            <ul><li>Class · box · Grad-CAM · confidence</li><li>Evidence-based recommendation (cited)</li><li>Human approval status · version history</li></ul>
            <div className="flowtag">→ Evaluation &amp; benchmark</div></div>
        </div>
      </div>
    </div>

    <div className="flow-note" style={{border: '1px solid var(--line)', borderRadius: '6px'}}>
      DATA FLOW · <b>IN</b> → 1 → 2 → {"{ 3 ‖ 4 }"} → <b>5</b> ⇄ 6 ⇄ 7 <span style={{color: 'var(--amber)'}}>(reflection until consistent)</span> → <b>9</b> gate → 10 → Evaluation. Solid edges carry data; the 7→5 and 9→5 back-edges carry <b>revisions</b>.
    </div>

    <p className="sec-lead" style={{marginTop: '44px'}}>Expand any layer for its component-level breakdown — internal workflow, algorithms, libraries, and the input/output contract that connects it to its neighbors.</p>

    

    
    <div className="layerdeep open">
      <div className="ld-head input" onClick={toggleAccordion} tabIndex="0" role="button"><div className="ld-badge">IN</div><div className="tt"><div className="k">Layer 01 · deterministic</div><h3>Input Data &amp; patient metadata</h3></div><div className="chev">›</div></div>
      <div className="ld-body"><div className="ld-inner">
        <p className="ld-lead">A multimodal intake that accepts a frontal chest radiograph plus structured patient context, normalizes formats, and rejects anything unusable <em>before</em> it reaches a model. In a real hospital this is where PACS/RIS integration and DICOM parsing live; for the hackathon, the RSNA DICOMs plus Age/Sex/View Position are the required core, with richer fields as optional extensions.</p>
        <div className="comp-grid">
          <div className="comp"><div className="ch">Image ingest</div><p>Accept DICOM / PNG / JPEG / NIfTI; extract pixel array + DICOM tags.</p><div className="io2">IN · <b>raw file</b><br />OUT · <b>1024² array + tags</b></div></div>
          <div className="comp"><div className="ch">Metadata bus</div><p>Age, Sex, View Position (required); vitals, CBC, CRP, ESR, priors (optional).</p><div className="io2">IN · <b>tabular / HL7 / FHIR</b><br />OUT · <b>typed record</b></div></div>
          <div className="comp"><div className="ch">Quality gate</div><p>Corruption detection, image-quality scoring, missing-field detection.</p><div className="io2">IN · <b>array + record</b><br />OUT · <b>accept / reject + reason</b></div></div>
          <div className="comp"><div className="ch">Hospital integration</div><p>PACS / RIS connectors, HL7 v2 &amp; FHIR resources, streaming + batch APIs.</p><div className="io2">IN · <b>hospital systems</b><br />OUT · <b>normalized study</b></div></div>
        </div>
        <div className="pipe"><span className="step hot">receive</span><span className="ar">→</span><span className="step">parse DICOM</span><span className="ar">→</span><span className="step">quality gate</span><span className="ar">→</span><span className="step">normalize record</span><span className="ar">→</span><span className="step hot">emit to N1</span></div>
        <div className="ld-meta">
          <div className="m"><span className="mh">Libraries</span><div className="chiprow"><span className="chip">pydicom</span><span className="chip">SimpleITK</span><span className="chip">nibabel</span><span className="chip">fhir.resources</span></div></div>
          <div className="m"><span className="mh">Failure handling</span><div className="chiprow"><span className="chip">reject + log reason</span><span className="chip">impute missing meta</span></div></div>
        </div>
      </div></div>
    </div>

    
    <div className="layerdeep">
      <div className="ld-head perc" onClick={toggleAccordion} tabIndex="0" role="button"><div className="ld-badge">P</div><div className="tt"><div className="k">Layer 02 · deterministic</div><h3>AI Perception</h3></div><div className="chev">›</div></div>
      <div className="ld-body"><div className="ld-inner">
        <p className="ld-lead">Two nodes turn pixels into structured signals. The <b>Preprocessing Agent (N1)</b> makes every image model-ready and comparable; the <b>Analysis Agent (N2)</b> classifies and localizes. Everything here is deterministic — no LLM touches a pixel or a coordinate. These outputs are the ground the reasoning layer stands on.</p>

        <p className="mini-h" style={{color: 'var(--scan)'}}>Node 1 · Image Preprocessing Agent</p>
        <div className="comp-grid">
          <div className="comp"><div className="ch">Image validation</div><p>Orientation detection, view-position check, rejects lateral / corrupt frames.</p><div className="io2">IN · <b>raw array</b> · OUT · <b>valid frame</b></div></div>
          <div className="comp"><div className="ch">Resize + pad</div><p>Standardize to model resolution; aspect-preserving pad; patch extraction option.</p><div className="io2">IN · <b>valid frame</b> · OUT · <b>1024² tensor</b></div></div>
          <div className="comp"><div className="ch">Normalization</div><p>CLAHE + histogram equalization, contrast enhancement, intensity normalization.</p><div className="io2">IN · <b>tensor</b> · OUT · <b>normalized tensor</b></div></div>
          <div className="comp"><div className="ch">Data augmentation</div><p>Flip · rotation · affine · elastic · CutMix / MixUp (train-time only).</p><div className="io2">IN · <b>tensor</b> · OUT · <b>augmented batch</b></div></div>
          <div className="comp"><div className="ch">Clean-up ops</div><p>Artifact + noise removal, optional bone suppression, lung segmentation.</p><div className="io2">IN · <b>tensor</b> · OUT · <b>masked tensor</b></div></div>
        </div>
        <div className="pipe"><span className="step hot">validate</span><span className="ar">→</span><span className="step">resize / pad</span><span className="ar">→</span><span className="step">CLAHE normalize</span><span className="ar">→</span><span className="step">augment</span><span className="ar">→</span><span className="step hot">batch → N2</span></div>

        <p className="mini-h" style={{color: 'var(--scan)', marginTop: '22px'}}>Node 2 · Chest X-ray Analysis Agent</p>
        <div className="comp-grid">
          <div className="comp"><div className="ch">Classifier head</div><p>ViT / ConvNeXt / DenseNet backbone → Normal / Lung-Opacity / Other. Recall-first threshold.</p><div className="io2">IN · <b>tensor</b> · OUT · <b>class + logits</b></div></div>
          <div className="comp"><div className="ch">Detector head</div><p>YOLOv11 or RetinaNet (ResNet-50) → lesion boxes; optional weighted-box-fusion ensemble.</p><div className="io2">IN · <b>tensor</b> · OUT · <b>boxes + scores</b></div></div>
          <div className="comp"><div className="ch">Uncertainty</div><p>MC-Dropout / deep-ensemble variance → per-read confidence signal.</p><div className="io2">IN · <b>logits</b> · OUT · <b>uncertainty</b></div></div>
          <div className="comp"><div className="ch">Feature export</div><p>Last conv map + embeddings passed downstream for Grad-CAM and fusion.</p><div className="io2">IN · <b>backbone</b> · OUT · <b>feature maps</b></div></div>
        </div>
        <div className="pipe"><span className="step hot">backbone</span><span className="ar">→</span><span className="step">classify</span><span className="ar">+</span><span className="step">detect</span><span className="ar">→</span><span className="step">calibrate conf.</span><span className="ar">→</span><span className="step hot">→ N3 ‖ N4 → N5</span></div>
        <div className="ld-meta">
          <div className="m"><span className="mh">Libraries</span><div className="chiprow"><span className="chip">MONAI</span><span className="chip">timm</span><span className="chip">ultralytics</span><span className="chip">Albumentations</span><span className="chip">OpenCV</span></div></div>
          <div className="m"><span className="mh">Serving</span><div className="chiprow"><span className="chip">ONNX / TensorRT</span><span className="chip">FP16 / INT8</span></div></div>
        </div>
      </div></div>
    </div>

    
    <div className="layerdeep">
      <div className="ld-head agent" onClick={toggleAccordion} tabIndex="0" role="button"><div className="ld-badge">A</div><div className="tt"><div className="k">Layer 03 · reasoning</div><h3>Agentic Intelligence</h3></div><div className="chev">›</div></div>
      <div className="ld-body"><div className="ld-inner">
        <p className="ld-lead">Where deterministic signals become clinical reasoning. Explainability (N3) and Metadata (N4) run in parallel and feed the Multi-Agent Reasoning core (N5), where a LangGraph supervisor coordinates four specialists over shared state. This is the only layer where an LLM reasons — and it reasons strictly <em>over tool outputs</em>, never computing numbers itself.</p>
        <div className="comp-grid">
          <div className="comp"><div className="ch">N3 · Explainability</div><p>Grad-CAM++ / LayerCAM / EigenCAM over the classifier's target layer; measures CAM–box IoU for alignment.</p><div className="io2">IN · <b>feature maps</b> · OUT · <b>heatmap + IoU</b></div></div>
          <div className="comp"><div className="ch">N4 · Metadata fusion</div><p>Categorical embeddings + tabular net; early / late / cross-attention fusion into a patient representation.</p><div className="io2">IN · <b>record</b> · OUT · <b>risk priors</b></div></div>
          <div className="comp"><div className="ch">N5 · Diagnosis Agent</div><p>Fuses class + boxes + CAM + priors into a structured candidate diagnosis and differential.</p><div className="io2">IN · <b>all signals</b> · OUT · <b>candidate Dx</b></div></div>
          <div className="comp"><div className="ch">N5 · Evidence Agent</div><p>Calls the RAG store (N6) for supporting / contradicting passages with source IDs.</p><div className="io2">IN · <b>candidate</b> · OUT · <b>evidence + cites</b></div></div>
          <div className="comp"><div className="ch">N5 · Verifier Agent</div><p>Adversarial check against evidence + calibration; routes revisions back on the reflection edge.</p><div className="io2">IN · <b>Dx + evidence</b> · OUT · <b>pass / revise</b></div></div>
          <div className="comp"><div className="ch">N5 · Report Agent</div><p>Composes the structured report only after the verifier passes.</p><div className="io2">IN · <b>verified bundle</b> · OUT · <b>report draft</b></div></div>
        </div>
        <div className="pipe"><span className="step">{"{ N3 ‖ N4 }"}</span><span className="ar">→</span><span className="step hot">Diagnosis</span><span className="ar">→</span><span className="step">Evidence (⇄N6)</span><span className="ar">→</span><span className="step">Verifier</span><span className="ar">↺</span><span className="step hot">Report → N9</span></div>
        <div className="ld-meta">
          <div className="m"><span className="mh">Framework</span><div className="chiprow"><span className="chip">LangGraph supervisor</span><span className="chip">shared state</span><span className="chip">interrupt()</span></div></div>
          <div className="m"><span className="mh">Patterns</span><div className="chiprow"><span className="chip">plan-and-solve</span><span className="chip">reflection</span><span className="chip">parallelization</span></div></div>
        </div>
      </div></div>
    </div>

    
    <div className="layerdeep">
      <div className="ld-head rag" onClick={toggleAccordion} tabIndex="0" role="button"><div className="ld-badge">K</div><div className="tt"><div className="k">Layer 04 · grounding</div><h3>Knowledge &amp; Medical RAG</h3></div><div className="chev">›</div></div>
      <div className="ld-body"><div className="ld-inner">
        <p className="ld-lead">The grounding layer (N6). A fully-offline hybrid retriever over trusted medical sources so that <em>every</em> recommendation carries a citation, a source, and a confidence. Retrieval-only — these sources never enter the evaluation set.</p>
        <div className="comp-grid">
          <div className="comp"><div className="ch">Ingestion</div><p>Chunk ATS/IDSA CAP guidelines, Semantic Scholar / PubMed abstracts; incremental indexing.</p><div className="io2">IN · <b>documents</b> · OUT · <b>chunks + meta</b></div></div>
          <div className="comp"><div className="ch">Embedding</div><p>bge-m3 / MedCPT / BioClinicalBERT dense vectors, stored locally.</p><div className="io2">IN · <b>chunks</b> · OUT · <b>vectors</b></div></div>
          <div className="comp"><div className="ch">Vector store</div><p>FAISS index (Milvus / Qdrant / Chroma as scale-up options).</p><div className="io2">IN · <b>vectors</b> · OUT · <b>ANN index</b></div></div>
          <div className="comp"><div className="ch">Hybrid retrieval</div><p>BM25 sparse + dense fusion, then cross-encoder rerank + context compression.</p><div className="io2">IN · <b>query</b> · OUT · <b>ranked passages</b></div></div>
          <div className="comp"><div className="ch">Citation + grounding</div><p>Attaches source, publication date, recommendation level; hallucination detection.</p><div className="io2">IN · <b>passages</b> · OUT · <b>grounded evidence</b></div></div>
        </div>
        <div className="pipe"><span className="step">ingest</span><span className="ar">→</span><span className="step">embed</span><span className="ar">→</span><span className="step hot">FAISS</span><span className="ar">→</span><span className="step">hybrid + rerank</span><span className="ar">→</span><span className="step hot">cited evidence → N5</span></div>
        <div className="ld-meta">
          <div className="m"><span className="mh">Eval</span><div className="chiprow"><span className="chip">RAGAS context recall</span><span className="chip">faithfulness</span></div></div>
          <div className="m"><span className="mh">Sources</span><div className="chiprow"><span className="chip">ATS/IDSA</span><span className="chip">Semantic Scholar</span><span className="chip">PubMed</span></div></div>
        </div>
      </div></div>
    </div>

    
    <div className="layerdeep">
      <div className="ld-head verify" onClick={toggleAccordion} tabIndex="0" role="button"><div className="ld-badge">V</div><div className="tt"><div className="k">Layer 05 · gate 2 of 3</div><h3>Clinical Verification</h3></div><div className="chev">›</div></div>
      <div className="ld-body"><div className="ld-inner">
        <p className="ld-lead">Node 7 — the machine gate before the human gate. It checks that the diagnosis is actually supported by the retrieved evidence and that its confidence is honest, sending anything that fails back into the reasoning loop.</p>
        <div className="comp-grid">
          <div className="comp"><div className="ch">Evidence validation</div><p>Chain-of-verification: does each claim trace to a retrieved passage? Contradiction detection.</p><div className="io2">IN · <b>Dx + evidence</b> · OUT · <b>consistency score</b></div></div>
          <div className="comp"><div className="ch">Confidence calibration</div><p>Temperature scaling · MC-Dropout · deep-ensemble → calibrated probability, ECE tracked.</p><div className="io2">IN · <b>logits + uncertainty</b> · OUT · <b>calibrated conf.</b></div></div>
          <div className="comp"><div className="ch">Rule engine</div><p>Medical rule checks + multi-agent voting for high-risk reads; safety validation.</p><div className="io2">IN · <b>bundle</b> · OUT · <b>flags</b></div></div>
          <div className="comp"><div className="ch">Escalation logic</div><p>Low consistency or poor calibration → revise (back to N5) or escalate to human.</p><div className="io2">IN · <b>flags</b> · OUT · <b>pass / revise / escalate</b></div></div>
        </div>
        <div className="pipe"><span className="step hot">validate evidence</span><span className="ar">→</span><span className="step">calibrate</span><span className="ar">→</span><span className="step">rule + vote</span><span className="ar">→</span><span className="step hot">pass → N9</span><span className="ar">↺</span><span className="step">revise → N5</span></div>
      </div></div>
    </div>

    
    <div className="layerdeep">
      <div className="ld-head human" onClick={toggleAccordion} tabIndex="0" role="button"><div className="ld-badge">H</div><div className="tt"><div className="k">Layer 06 · gate 3 of 3</div><h3>Human Oversight</h3></div><div className="chev">›</div></div>
      <div className="ld-body"><div className="ld-inner">
        <p className="ld-lead">Node 9 — the mandatory human checkpoint, implemented as a LangGraph <code>interrupt()</code> that pauses the run with full context in view. A design pattern, not a fallback.</p>
        <div className="comp-grid">
          <div className="comp"><div className="ch">Radiologist dashboard</div><p>Streamlit UI: radiograph, boxes, Grad-CAM overlay, cited evidence, calibrated confidence side by side.</p><div className="io2">IN · <b>verified bundle</b> · OUT · <b>decision</b></div></div>
          <div className="comp"><div className="ch">Annotation tools</div><p>Bounding-box editing, heatmap validation, correction capture.</p><div className="io2">IN · <b>review</b> · OUT · <b>edits</b></div></div>
          <div className="comp"><div className="ch">Approve / Revise / Reject</div><p>Approve → report; Revise → re-enters graph at N5; Reject → close with reason.</p><div className="io2">IN · <b>clinician</b> · OUT · <b>routed state</b></div></div>
          <div className="comp"><div className="ch">Governance</div><p>RBAC, immutable audit trail, version control, feedback loop for continuous learning.</p><div className="io2">IN · <b>every action</b> · OUT · <b>audit record</b></div></div>
        </div>
        <div className="pipe"><span className="step hot">interrupt()</span><span className="ar">→</span><span className="step">clinician reviews</span><span className="ar">→</span><span className="step hot">approve → N10</span><span className="ar">↺</span><span className="step">revise → N5</span></div>
      </div></div>
    </div>

    
    <div className="layerdeep">
      <div className="ld-head report" onClick={toggleAccordion} tabIndex="0" role="button"><div className="ld-badge">R</div><div className="tt"><div className="k">Layer 07 · output</div><h3>Final Diagnostic Report</h3></div><div className="chev">›</div></div>
      <div className="ld-body"><div className="ld-inner">
        <p className="ld-lead">Node 10 — assembled only after all three gates pass. A single interoperable artifact that carries the finding, the evidence, the explanation, and the human sign-off, in both human- and machine-readable form.</p>
        <div className="comp-grid">
          <div className="comp"><div className="ch">Clinical content</div><p>Patient summary, classification, boxes, Grad-CAM, severity, differential, cited recommendation, follow-up.</p><div className="io2">IN · <b>approved bundle</b> · OUT · <b>report body</b></div></div>
          <div className="comp"><div className="ch">Trust block</div><p>Confidence score, evidence citations with dates, limitations + warnings, approval status.</p><div className="io2">IN · <b>bundle</b> · OUT · <b>trust section</b></div></div>
          <div className="comp"><div className="ch">Formats</div><p>PDF for clinicians; JSON / XML for systems; FHIR / HL7 for interoperability.</p><div className="io2">IN · <b>report</b> · OUT · <b>PDF · JSON · FHIR</b></div></div>
          <div className="comp"><div className="ch">Versioning</div><p>Full version history; every revision and approver retained.</p><div className="io2">IN · <b>report</b> · OUT · <b>versioned record</b></div></div>
        </div>
        <div className="pipe"><span className="step hot">assemble</span><span className="ar">→</span><span className="step">attach evidence + conf.</span><span className="ar">→</span><span className="step">render PDF / FHIR</span><span className="ar">→</span><span className="step hot">→ Evaluation</span></div>
      </div></div>
    </div>

    <div className="callout">
      <b>Reading the map against the diagram</b>
      The swimlanes mirror the reference figure one-to-one — same node numbers, same left-to-right agent order inside N5, same green RAG / purple verifier / gray human / dark-green report coding. Where the master-prompt spec adds enterprise depth (PACS/FHIR intake, hybrid rerank, calibration methods, RBAC + audit), those live inside the layer deep-dives as optional extensions, clearly beyond the hackathon's required core.
    </div>
  </div>
</section>


<section id="agents">
  <div className="wrap">
    <div className="sec-head"><span className="sec-num">03 /</span><h2>The reasoning team</h2></div>
    <p className="sec-lead">Four specialist reasoning agents inside node N5, each with a single job, a fixed tool catalog, and strict I/O. Keeping roles narrow is what makes the system debuggable — you can trace exactly which agent produced which claim.</p>
    <div className="divider"></div>
    <div className="agents">
      <div className="agent">
        <div className="top"><div className="glyph">Dx</div><div><h3>Diagnosis Agent</h3><div className="role">Synthesizer</div></div></div>
        <p>Fuses detector output, Grad-CAM localization, and metadata priors into a candidate diagnosis + differential. Produces a structured claim, never free-form prose.</p>
        <div className="io"><span>IN · <b>class, boxes, heatmap, priors</b></span><span>OUT · <b>candidate Dx + rationale</b></span></div>
        <div className="pattern">PATTERN · Plan-and-solve</div>
      </div>
      <div className="agent">
        <div className="top"><div className="glyph">Ev</div><div><h3>Evidence Agent</h3><div className="role">Retriever</div></div></div>
        <p>Queries the Medical RAG store for guideline passages + literature that support or contradict the candidate. Returns passages with source IDs for citation.</p>
        <div className="io"><span>IN · <b>candidate Dx</b></span><span>OUT · <b>ranked evidence + cites</b></span></div>
        <div className="pattern">PATTERN · Tool-use / RAG</div>
      </div>
      <div className="agent">
        <div className="top"><div className="glyph">✓</div><div><h3>Verifier Agent</h3><div className="role">Adversary</div></div></div>
        <p>Checks the diagnosis against evidence and calibrated confidence. Flags unsupported claims and low-calibration reads, sending them back for revision.</p>
        <div className="io"><span>IN · <b>Dx + evidence + conf.</b></span><span>OUT · <b>pass / revise + reasons</b></span></div>
        <div className="pattern">PATTERN · Reflection loop</div>
      </div>
      <div className="agent">
        <div className="top"><div className="glyph">Rx</div><div><h3>Report Agent</h3><div className="role">Composer</div></div></div>
        <p>Assembles the final clinician-facing report only after the verifier passes: findings, cited recommendation, confidence, and a slot for human sign-off.</p>
        <div className="io"><span>IN · <b>verified bundle</b></span><span>OUT · <b>structured report</b></span></div>
        <div className="pattern">PATTERN · Structured generation</div>
      </div>
    </div>
    <div className="callout">
      <b>Why an explicit Verifier</b>
      Recent reviews of clinical multi-agent systems report large accuracy gains when specialist agents cross-verify rather than a single LLM answering alone. The Verifier is the cheapest place to catch a hallucinated recommendation before it reaches a clinician — and the reflection back-edge resolves most reasoning failures that a raw re-run would not.
    </div>
  </div>
</section>


<section id="patterns">
  <div className="wrap">
    <div className="sec-head"><span className="sec-num">04 /</span><h2>Agentic design patterns applied</h2></div>
    <p className="sec-lead">Each pattern is added to solve a specific failure mode, not for its own sake. The rule: stay on the minimum control mechanism per failure mode — add reflection only when verification fails, planning only when steps have dependencies, multi-agent only when work exceeds a single role.</p>
    <div className="divider"></div>
    <div className="patterns">
      <div className="pat"><h4>Tool Use <span className="use">foundation</span></h4><p>Detector, Grad-CAM, RAG retriever and calibrator are a fixed tool catalog with strict input/output schemas. The agents select tools; the tools do the computing.</p><div className="where">SOLVES · <b>hallucinated numbers</b> — coordinates & probabilities come from tools.</div></div>
      <div className="pat"><h4>Reflection <span className="use">verification</span></h4><p>The Verifier critiques the diagnosis against evidence and calibration, then routes back to the Diagnosis agent for one corrected pass. Bounded — not endless.</p><div className="where">SOLVES · <b>silent errors</b> — explicit critique before anything is final.</div></div>
      <div className="pat"><h4>Planning <span className="use">dependencies</span></h4><p>The supervisor decomposes the read into ordered steps (perceive → localize → retrieve → verify) so the reasoning never drifts mid-task.</p><div className="where">SOLVES · <b>step-6 drift</b> — an explicit plan object per run.</div></div>
      <div className="pat"><h4>Multi-Agent <span className="use">scope</span></h4><p>Perception, retrieval, verification and reporting each exceed one context window and one role, so they become specialist nodes on the graph.</p><div className="where">SOLVES · <b>one-agent-does-everything</b> — the classic production ceiling.</div></div>
      <div className="pat"><h4>Human-in-the-Loop <span className="use">gate</span></h4><p>A graph interrupt pauses at N9; the clinician approves or revises with full evidence in view. Treated as a design pattern, not a fallback.</p><div className="where">SOLVES · <b>autonomy risk</b> — a mandatory checkpoint in a high-stakes domain.</div></div>
      <div className="pat"><h4>Parallelization <span className="use">latency</span></h4><p>Explainability (N3) and Metadata (N4) have no dependency on each other and run concurrently via LangGraph's fan-out, cutting wall-clock latency.</p><div className="where">SOLVES · <b>serial slowness</b> — independent nodes run at once.</div></div>
    </div>
  </div>
</section>


<section id="stack">
  <div className="wrap">
    <div className="sec-head"><span className="sec-num">05 /</span><h2>The best-fit ecosystem</h2></div>
    <p className="sec-lead">Chosen for a 24 GB single-GPU, fully-offline deployment. Every model runs quantized on-device; every service self-hosts. Where the brief lists a tool, we either keep it or state a stronger fit and why.</p>
    <div className="divider"></div>
    <div className="stack">
      <div className="layer">
        <div className="lh"><h3>Perception</h3><span className="b">VISION</span></div>
        <ul>
          <li><b>PyTorch + MONAI</b><span className="why">medical imaging primitives</span></li>
          <li><b>timm ViT / ConvNeXt</b><span className="why">classifier backbone</span></li>
          <li><b>YOLOv11 or RetinaNet</b><span className="why">box localization</span></li>
          <li><b>pytorch-grad-cam</b><span className="why">Grad-CAM++ heatmaps</span></li>
          <li><b>Albumentations + CLAHE</b><span className="why">CXR-aware augment</span></li>
          <li><b>pydicom · SimpleITK</b><span className="why">DICOM I/O</span></li>
        </ul>
      </div>
      <div className="layer">
        <div className="lh"><h3>Reasoning</h3><span className="b">AGENTIC</span></div>
        <ul>
          <li><b>LangGraph</b><span className="why">stateful graph + interrupt()</span></li>
          <li><b>Qwen2.5 7B/14B 4-bit</b><span className="why">local reasoning LLM</span></li>
          <li><b>Llama 3.1 8B (alt)</b><span className="why">fallback reasoner</span></li>
          <li><b>vLLM / Ollama</b><span className="why">quantized serving on 24 GB</span></li>
          <li><b>FAISS + bge-m3</b><span className="why">dense retrieval index</span></li>
          <li><b>MedGemma / CheXagent</b><span className="why">bonus VLM second opinion</span></li>
        </ul>
      </div>
      <div className="layer">
        <div className="lh"><h3>Eval + Ops</h3><span className="b">RELIABILITY</span></div>
        <ul>
          <li><b>DeepEval</b><span className="why">CI/CD deployment gate</span></li>
          <li><b>RAGAS</b><span className="why">reference-free RAG metrics</span></li>
          <li><b>Arize Phoenix</b><span className="why">OTel trace observability</span></li>
          <li><b>MLflow</b><span className="why">model + experiment registry</span></li>
          <li><b>Streamlit</b><span className="why">clinician review UI</span></li>
          <li><b>Docker + DVC</b><span className="why">reproducible offline build</span></li>
        </ul>
      </div>
    </div>
    <div className="callout">
      <b>Deviations from the brief, justified</b>
      YOLOv11 is added alongside RetinaNet — RetinaNet ensembles historically topped the RSNA leaderboard (high mAP), while YOLOv11 gives real-time speed inside the VRAM budget; run both, keep the stronger validation mAP. vLLM/Ollama is added for 4-bit serving so a 14B reasoner + a ViT detector + a retriever all coexist under 24 GB. Phoenix (OpenTelemetry-native, self-hostable) is the observability backbone so the whole system stays fully offline.
    </div>
  </div>
</section>


<section id="phases">
  <div className="wrap">
    <div className="sec-head"><span className="sec-num">06 /</span><h2>Phased build plan</h2></div>
    <p className="sec-lead">Eight phases, sequenced so each produces a measurable deliverable before the next begins. Click any phase to expand its tasks, tooling, exit criteria, and deliverable. Build vertical slices — a thin end-to-end path first, then deepen each node.</p>
    <div className="divider"></div>

    <div className="phases">

      <div className="phase open">
        <div className="phase-head" onClick={toggleAccordion} tabIndex="0" role="button"><div className="l"><div className="p">Phase 00 · Foundation</div><h3>Data, splits &amp; scaffolding</h3><div className="goal">Reproducible, leak-free data and a runnable empty pipeline before any modeling.</div></div><div className="r"><div className="win">EXIT · frozen split + CI green</div><div className="chev">›</div></div></div>
        <div className="phase-body"><div className="phase-inner"><div className="grid2">
          <div>
            <p className="mini-h">Tasks</p>
            <ul className="tasklist">
              <li>Ingest RSNA DICOMs; convert to 1024×1024 with pydicom/SimpleITK</li>
              <li>Build the fixed <b>70/15/15</b> split sorted by patientId, random_state=42 — no patient leakage across sets</li>
              <li>Version data + splits with DVC; log everything to MLflow</li>
              <li>Scaffold the LangGraph skeleton with stub nodes N1–N10</li>
              <li>Set up Docker, Phoenix tracing, and a green CI pipeline</li>
            </ul>
          </div>
          <div>
            <p className="mini-h">Tooling</p>
            <div className="chiprow"><span className="chip g">pydicom</span><span className="chip g">DVC</span><span className="chip g">MLflow</span><span className="chip">Docker</span><span className="chip">LangGraph stubs</span><span className="chip">Phoenix</span></div>
            <p className="mini-h" style={{marginTop: '18px'}}>Exit criteria</p>
            <div className="chiprow"><span className="chip">split hash pinned</span><span className="chip">empty graph runs end-to-end</span></div>
            <div className="deliver"><b>Deliverable</b>Frozen split manifest, data card, and a runnable (stubbed) pipeline in CI.</div>
          </div>
        </div></div></div>
      </div>

      <div className="phase">
        <div className="phase-head" onClick={toggleAccordion} tabIndex="0" role="button"><div className="l"><div className="p">Phase 01 · Perception A</div><h3>Classification backbone</h3><div className="goal">A calibrated Normal / Lung-Opacity / Other classifier — the recall-first core.</div></div><div className="r"><div className="win">EXIT · recall &amp; AUROC target</div><div className="chev">›</div></div></div>
        <div className="phase-body"><div className="phase-inner"><div className="grid2">
          <div>
            <p className="mini-h">Tasks</p>
            <ul className="tasklist">
              <li>Fine-tune a ViT (or ConvNeXt) via timm on the 3-class task</li>
              <li>CLAHE + Albumentations augmentation; class-weighted loss for imbalance</li>
              <li>Tune the operating threshold for <b>high recall</b> (minimize false negatives)</li>
              <li>Apply temperature scaling; measure ECE for calibration</li>
            </ul>
          </div>
          <div>
            <p className="mini-h">Tooling</p>
            <div className="chiprow"><span className="chip g">timm ViT</span><span className="chip g">ConvNeXt</span><span className="chip">Albumentations</span><span className="chip">temp-scaling</span></div>
            <p className="mini-h" style={{marginTop: '18px'}}>Exit criteria</p>
            <div className="chiprow"><span className="chip">recall ≥ target on val</span><span className="chip">ECE reported</span></div>
            <div className="deliver"><b>Deliverable</b>Registered classifier checkpoint + calibration curve + threshold rationale.</div>
          </div>
        </div></div></div>
      </div>

      <div className="phase">
        <div className="phase-head" onClick={toggleAccordion} tabIndex="0" role="button"><div className="l"><div className="p">Phase 02 · Perception B</div><h3>Lesion localization</h3><div className="goal">Bounding boxes on opacity regions, measured by IoU / mAP.</div></div><div className="r"><div className="win">EXIT · mAP@0.5 target</div><div className="chev">›</div></div></div>
        <div className="phase-body"><div className="phase-inner"><div className="grid2">
          <div>
            <p className="mini-h">Tasks</p>
            <ul className="tasklist">
              <li>Train YOLOv11 and a RetinaNet (ResNet-50); compare validation mAP</li>
              <li>Optionally ensemble boxes with weighted-box-fusion (the RSNA-winning trick)</li>
              <li>Wire N2 to emit boxes + scores in a strict schema</li>
              <li>Validate IoU against ground-truth annotations</li>
            </ul>
          </div>
          <div>
            <p className="mini-h">Tooling</p>
            <div className="chiprow"><span className="chip g">YOLOv11</span><span className="chip g">RetinaNet</span><span className="chip">MMDetection</span><span className="chip">WBF ensemble</span></div>
            <p className="mini-h" style={{marginTop: '18px'}}>Exit criteria</p>
            <div className="chiprow"><span className="chip">mAP@0.5 target</span><span className="chip">schema-valid output</span></div>
            <div className="deliver"><b>Deliverable</b>Detector checkpoint, IoU/mAP report, box-fusion config.</div>
          </div>
        </div></div></div>
      </div>

      <div className="phase">
        <div className="phase-head" onClick={toggleAccordion} tabIndex="0" role="button"><div className="l"><div className="p">Phase 03 · Explainability</div><h3>Grad-CAM &amp; alignment</h3><div className="goal">Heatmaps that actually overlap the lesion — the brownie-point win.</div></div><div className="r"><div className="win">EXIT · CAM–box IoU measured</div><div className="chev">›</div></div></div>
        <div className="phase-body"><div className="phase-inner"><div className="grid2">
          <div>
            <p className="mini-h">Tasks</p>
            <ul className="tasklist">
              <li>Generate Grad-CAM++ over the classifier's target layer (N3)</li>
              <li>Overlay heatmap on the radiograph; export for the report</li>
              <li><b>Validate alignment</b>: measure IoU between CAM mass and ground-truth box</li>
              <li>Flag low-alignment reads for extra verifier scrutiny</li>
            </ul>
          </div>
          <div>
            <p className="mini-h">Tooling</p>
            <div className="chiprow"><span className="chip g">pytorch-grad-cam</span><span className="chip">OpenCV overlay</span><span className="chip">IoU metric</span></div>
            <p className="mini-h" style={{marginTop: '18px'}}>Exit criteria</p>
            <div className="chiprow"><span className="chip">CAM–lesion IoU logged</span></div>
            <div className="deliver"><b>Deliverable</b>Explainability validation report (CAM vs ground-truth localization).</div>
          </div>
        </div></div></div>
      </div>

      <div className="phase">
        <div className="phase-head" onClick={toggleAccordion} tabIndex="0" role="button"><div className="l"><div className="p">Phase 04 · Knowledge</div><h3>Medical RAG index</h3><div className="goal">Grounding store over ATS/IDSA guidelines + literature, retrieval-only.</div></div><div className="r"><div className="win">EXIT · RAGAS recall/precision</div><div className="chev">›</div></div></div>
        <div className="phase-body"><div className="phase-inner"><div className="grid2">
          <div>
            <p className="mini-h">Tasks</p>
            <ul className="tasklist">
              <li>Chunk ATS/IDSA CAP guidelines + Semantic Scholar abstracts</li>
              <li>Embed with bge-m3; build a FAISS index (fully local)</li>
              <li>Build N6 retriever tool returning passages + source IDs for citation</li>
              <li>Evaluate with RAGAS: context precision, context recall, faithfulness</li>
            </ul>
          </div>
          <div>
            <p className="mini-h">Tooling</p>
            <div className="chiprow"><span className="chip g">FAISS</span><span className="chip g">bge-m3</span><span className="chip">LangChain</span><span className="chip g">RAGAS</span></div>
            <p className="mini-h" style={{marginTop: '18px'}}>Exit criteria</p>
            <div className="chiprow"><span className="chip">context-recall target</span><span className="chip">every claim cite-able</span></div>
            <div className="deliver"><b>Deliverable</b>Offline FAISS index + retrieval eval report + citation contract.</div>
          </div>
        </div></div></div>
      </div>

      <div className="phase">
        <div className="phase-head" onClick={toggleAccordion} tabIndex="0" role="button"><div className="l"><div className="p">Phase 05 · Reasoning</div><h3>Multi-agent orchestration</h3><div className="goal">Wire the Dx / Evidence / Verifier / Report team with the reflection loop.</div></div><div className="r"><div className="win">EXIT · consistent verified output</div><div className="chev">›</div></div></div>
        <div className="phase-body"><div className="phase-inner"><div className="grid2">
          <div>
            <p className="mini-h">Tasks</p>
            <ul className="tasklist">
              <li>Implement N5 supervisor + four specialist agents on LangGraph</li>
              <li>Serve Qwen2.5 14B 4-bit via vLLM/Ollama within VRAM budget</li>
              <li>Add the Verifier→Diagnosis reflection back-edge (bounded retries)</li>
              <li>Enforce structured output schemas so the report never free-forms</li>
            </ul>
          </div>
          <div>
            <p className="mini-h">Tooling</p>
            <div className="chiprow"><span className="chip g">LangGraph</span><span className="chip g">Qwen2.5 4-bit</span><span className="chip">vLLM</span><span className="chip">Pydantic schemas</span></div>
            <p className="mini-h" style={{marginTop: '18px'}}>Exit criteria</p>
            <div className="chiprow"><span className="chip">no unsupported claims</span><span className="chip">retries bounded</span></div>
            <div className="deliver"><b>Deliverable</b>Working reasoning graph with full step-level Phoenix traces.</div>
          </div>
        </div></div></div>
      </div>

      <div className="phase">
        <div className="phase-head" onClick={toggleAccordion} tabIndex="0" role="button"><div className="l"><div className="p">Phase 06 · Oversight</div><h3>Verification, calibration &amp; HITL</h3><div className="goal">The three gates: evidence check, calibrated confidence, clinician approval.</div></div><div className="r"><div className="win">EXIT · approve/revise loop live</div><div className="chev">›</div></div></div>
        <div className="phase-body"><div className="phase-inner"><div className="grid2">
          <div>
            <p className="mini-h">Tasks</p>
            <ul className="tasklist">
              <li>N7 evidence-consistency + confidence calibration (ECE) checks</li>
              <li>LangGraph <b>interrupt()</b> at N9 to pause for human review</li>
              <li>Streamlit review UI: heatmap, boxes, evidence, confidence, Approve / Revise</li>
              <li>Persist approval status + reviewer notes back into state</li>
            </ul>
          </div>
          <div>
            <p className="mini-h">Tooling</p>
            <div className="chiprow"><span className="chip g">interrupt()</span><span className="chip g">Streamlit</span><span className="chip">ECE calibration</span></div>
            <p className="mini-h" style={{marginTop: '18px'}}>Exit criteria</p>
            <div className="chiprow"><span className="chip">human gate blocks final</span><span className="chip">revise re-enters graph</span></div>
            <div className="deliver"><b>Deliverable</b>Clinician review app + resumable checkpointed runs.</div>
          </div>
        </div></div></div>
      </div>

      <div className="phase">
        <div className="phase-head" onClick={toggleAccordion} tabIndex="0" role="button"><div className="l"><div className="p">Phase 07 · Ship</div><h3>Report, eval harness &amp; demo</h3><div className="goal">Final report generator, the full evaluation ecosystem, and a packaged offline demo.</div></div><div className="r"><div className="win">EXIT · all gates green, dockerized</div><div className="chev">›</div></div></div>
        <div className="phase-body"><div className="phase-inner"><div className="grid2">
          <div>
            <p className="mini-h">Tasks</p>
            <ul className="tasklist">
              <li>N10 assembles class · box · Grad-CAM · confidence · cited rec · approval → PDF</li>
              <li>Wire DeepEval as a CI deployment gate across every layer (see §07)</li>
              <li>Run the full test suite on the frozen test split; record in MLflow</li>
              <li>Package everything in Docker for a fully offline 24 GB run</li>
            </ul>
          </div>
          <div>
            <p className="mini-h">Tooling</p>
            <div className="chiprow"><span className="chip g">DeepEval</span><span className="chip g">MLflow</span><span className="chip">ReportLab</span><span className="chip">Docker</span></div>
            <p className="mini-h" style={{marginTop: '18px'}}>Exit criteria</p>
            <div className="chiprow"><span className="chip">CI gates pass</span><span className="chip">offline demo boots</span></div>
            <div className="deliver"><b>Deliverable</b>Final report generator, eval dashboard, and a one-command offline demo.</div>
          </div>
        </div></div></div>
      </div>

    </div>
  </div>
</section>


<section id="evals">
  <div className="wrap">
    <div className="sec-head"><span className="sec-num">07 /</span><h2>Evaluation ecosystem</h2></div>
    <p className="sec-lead">Reliability comes from measuring every layer independently <em>and</em> end-to-end. Development-time metrics (RAGAS, component tests) tell you what to fix; a CI gate (DeepEval) decides what is allowed to ship; Phoenix traces tell you why something broke in a run. Nothing merges unless its gate is green.</p>
    <div className="divider"></div>
    <div className="evalwrap"><div className="evalscroll">
      <table className="eval">
        <thead><tr><th>Layer</th><th>What we measure</th><th>Metric</th><th>Tool</th><th>CI gate</th></tr></thead>
        <tbody>
          <tr><td className="layer-c">Classification</td><td><b>Missed pneumonia</b> and overall discrimination</td><td className="metric">Recall · AUROC · F1</td><td>sklearn + MLflow</td><td className="gate">recall ≥ τ</td></tr>
          <tr><td className="layer-c">Calibration</td><td>Are confidence scores honest?</td><td className="metric">ECE · reliability curve</td><td>temp-scaling</td><td className="gate">ECE ≤ τ</td></tr>
          <tr><td className="layer-c">Localization</td><td>Do boxes land on the lesion?</td><td className="metric">IoU · mAP@0.5</td><td>detection eval</td><td className="gate">mAP ≥ τ</td></tr>
          <tr><td className="layer-c">Explainability</td><td>Does Grad-CAM overlap ground truth?</td><td className="metric">CAM–box IoU</td><td>custom + Phoenix</td><td className="gate">alignment ≥ τ</td></tr>
          <tr><td className="layer-c">Retrieval (RAG)</td><td>Right evidence, faithfully used?</td><td className="metric">context precision/recall · faithfulness</td><td>RAGAS</td><td className="gate">faithfulness ≥ τ</td></tr>
          <tr><td className="layer-c">Reasoning</td><td>Are claims grounded &amp; hallucination-free?</td><td className="metric">groundedness · answer relevancy · G-Eval</td><td>DeepEval</td><td className="gate">no unsupported claim</td></tr>
          <tr><td className="layer-c">Agent trace</td><td>Right tool, no loops, no runaway cost</td><td className="metric">tool-correctness · step count · tokens</td><td>Phoenix (OTel)</td><td className="gate">loop-free trace</td></tr>
          <tr><td className="layer-c">End-to-end</td><td>Full pipeline on the frozen test set</td><td className="metric">report accuracy · HITL agreement</td><td>DeepEval suite</td><td className="gate">all gates green</td></tr>
        </tbody>
      </table>
    </div></div>
    <div className="callout">
      <b>The eval philosophy</b>
      Treat observability as a requirement, not a nice-to-have. Step-level traces — reasoning, tool call, tool result, decision — are the only way to understand what an agent actually did when it fails. Build failure-mode tests <em>early</em>: probe tool misuse, infinite loops, routing failures, and degraded performance under long context. Evaluation shifts you from output-tweaking to system design.
    </div>
  </div>
</section>


<section id="repos">
  <div className="wrap">
    <div className="sec-head"><span className="sec-num">08 /</span><h2>Open-source repos to build on</h2></div>
    <p className="sec-lead">Vetted, actively-maintained, permissive-license building blocks — grouped by the layer they serve. Prefer these over writing orchestration, retrieval, or calibration from scratch.</p>
    <div className="divider"></div>
    <div className="repos">
      <div className="repo"><div className="rt"><h4>langchain-ai/langgraph</h4><span className="cat">Orchestration</span></div><p>Stateful multi-agent graphs with checkpointing, interrupts, and time-travel debugging — the backbone of N5–N9.</p><div className="use">USE FOR · <b>supervisor graph + HITL interrupt</b></div></div>
      <div className="repo"><div className="rt"><h4>crewAIInc/crewAI</h4><span className="cat">Orchestration</span></div><p>Role-based agent teams with the fastest prototyping ergonomics — a quick way to sketch the Dx/Evidence/Verifier/Report roles.</p><div className="use">USE FOR · <b>rapid role prototyping</b></div></div>
      <div className="repo"><div className="rt"><h4>confident-ai/deepeval</h4><span className="cat">Evaluation</span></div><p>50+ metrics with native pytest integration — turns evaluation into a CI/CD deployment gate for agents and RAG.</p><div className="use">USE FOR · <b>the merge gate</b></div></div>
      <div className="repo"><div className="rt"><h4>explodinggradients/ragas</h4><span className="cat">Evaluation</span></div><p>Reference-free RAG metrics (context precision/recall, faithfulness) plus synthetic test-set generation from your KB.</p><div className="use">USE FOR · <b>RAG index quality</b></div></div>
      <div className="repo"><div className="rt"><h4>Arize-ai/phoenix</h4><span className="cat">Observability</span></div><p>OpenTelemetry-native, self-hostable tracing + LLM evals — full offline observability over every agent step.</p><div className="use">USE FOR · <b>step-level traces</b></div></div>
      <div className="repo"><div className="rt"><h4>jacobgil/pytorch-grad-cam</h4><span className="cat">Explainability</span></div><p>Grad-CAM, Grad-CAM++, and many CAM variants for CNNs and ViTs — powers node N3.</p><div className="use">USE FOR · <b>heatmap generation</b></div></div>
      <div className="repo"><div className="rt"><h4>ultralytics/ultralytics</h4><span className="cat">Detection</span></div><p>YOLOv11 training and inference in a few lines — fast, VRAM-friendly lesion localization.</p><div className="use">USE FOR · <b>bounding boxes (N2)</b></div></div>
      <div className="repo"><div className="rt"><h4>Project-MONAI/MONAI</h4><span className="cat">Medical Vision</span></div><p>PyTorch-based medical imaging toolkit — transforms, networks, and metrics built for radiology.</p><div className="use">USE FOR · <b>preprocessing + backbones</b></div></div>
      <div className="repo"><div className="rt"><h4>huggingface/timm</h4><span className="cat">Classification</span></div><p>The canonical library of pretrained ViT/ConvNeXt backbones for the 3-class classifier.</p><div className="use">USE FOR · <b>classifier (N2)</b></div></div>
      <div className="repo"><div className="rt"><h4>facebookresearch/faiss</h4><span className="cat">Retrieval</span></div><p>High-performance local vector index for the guideline + literature store — no external service needed.</p><div className="use">USE FOR · <b>RAG index (N6)</b></div></div>
      <div className="repo"><div className="rt"><h4>vllm-project/vllm</h4><span className="cat">Serving</span></div><p>High-throughput quantized LLM serving so a 14B reasoner fits alongside vision models under 24 GB.</p><div className="use">USE FOR · <b>local LLM serving</b></div></div>
      <div className="repo"><div className="rt"><h4>Stanford-AIMI/CheXagent</h4><span className="cat">Bonus VLM</span></div><p>A chest-X-ray foundation vision-language model — an optional second-opinion agent for the bonus track.</p><div className="use">USE FOR · <b>VLM cross-check</b></div></div>
    </div>
    <div className="callout">
      <b>Always verify before you pin</b>
      Star counts, licenses, and API surfaces move fast. Confirm each repo's current license and latest release against its GitHub page before committing it to the offline build — and pin exact versions in your lockfile so the 24 GB demo is reproducible.
    </div>
  </div>
</section>


<section id="reliability">
  <div className="wrap">
    <div className="sec-head"><span className="sec-num">09 /</span><h2>Reliable, maintainable, monitored</h2></div>
    <p className="sec-lead">Four engineering pillars that keep the system trustworthy over time — the difference between a demo that works once and a system that runs unattended.</p>
    <div className="divider"></div>
    <div className="rel">
      <div className="pillar"><div className="pn">Pillar 01</div><h3>Reliability</h3><ul><li>Fixed tool catalog, strict I/O schemas</li><li>Bounded reflection — no infinite loops</li><li>Token &amp; step budget per run</li><li>Graceful degrade if a node fails</li></ul></div>
      <div className="pillar"><div className="pn">Pillar 02</div><h3>Maintainability</h3><ul><li>One job per agent — easy to swap</li><li>DVC + MLflow reproducibility</li><li>Docker-pinned offline environment</li><li>Config-driven models &amp; thresholds</li></ul></div>
      <div className="pillar"><div className="pn">Pillar 03</div><h3>Monitoring</h3><ul><li>Phoenix step-level OTel traces</li><li>Per-layer metric dashboards</li><li>Drift &amp; calibration watch</li><li>Cost &amp; latency per node</li></ul></div>
      <div className="pillar"><div className="pn">Pillar 04</div><h3>Safety</h3><ul><li>Mandatory human gate (N9)</li><li>Every recommendation is cited</li><li>OWASP-LLM-aware guardrails</li><li>Recall-first operating point</li></ul></div>
    </div>
  </div>
</section>

</main>



<main id="page-brief" className={`page ${activePage === 'brief' ? 'active' : ''}`}>
  <header className="phero">
    <div className="wrap">
      <span className="tag"><span className="status-dot" style={{animation: 'none'}}></span>Project brief · PS-05 · Autonomous Medical Imaging Diagnosis</span>
      <h1>What we're<br /><span className="hi">building</span>, and why</h1>
      <p className="sub">A plain-language description of the whole project: the problem, the users, what goes in and comes out, what's in scope versus stretch, how success is measured, and the constraints that shape every decision. This is the page you send a new teammate or a judge to get oriented in five minutes.</p>
    </div>
  </header>

  <section style={{paddingTop: '20px'}}>
    <div className="wrap">
      <div className="problem-band">
        <h3>The problem</h3>
        <p>Radiologists read enormous volumes of chest X-rays under time pressure, and pneumonia — especially subtle lung opacities — is easy to miss. A missed pneumonia (false negative) is the expensive failure. We're building an <b>agentic assistant</b> that reads a frontal chest X-ray with patient context, detects and localizes pneumonia, explains its reasoning visually, grounds every recommendation in trusted medical evidence, verifies itself, and then hands off to a clinician for the final call — all running fully offline on a single 24 GB GPU.</p>
      </div>

      <div className="sec-head"><span className="sec-num">A /</span><h2>Who it's for &amp; what it does</h2></div>
      <div className="divider"></div>
      <div className="brief-grid">
        <div className="brief-card">
          <div className="k">Primary user</div>
          <h3>The radiologist</h3>
          <p>The system never replaces the clinician — it prepares a decision. The radiologist sees a candidate diagnosis, a heatmap showing <em>where</em> the model looked, boxes on the suspect region, cited evidence, and an honest confidence score, then approves, revises, or rejects.</p>
          <ul>
            <li><b>Cuts read time</b> by pre-localizing and pre-drafting</li>
            <li><b>Reduces misses</b> with a recall-first operating point</li>
            <li><b>Stays in control</b> — the human gate is mandatory</li>
          </ul>
        </div>
        <div className="brief-card">
          <div className="k">Core capability</div>
          <h3>What the agent produces</h3>
          <p>For each study, an interoperable report bundle carrying the finding, the explanation, the evidence, and the sign-off — human-readable and machine-readable.</p>
          <ul>
            <li>Classification: <b>Normal / Lung Opacity / Other</b></li>
            <li>Lesion <b>bounding box</b> + Grad-CAM heatmap</li>
            <li>Calibrated <b>confidence score</b></li>
            <li>Evidence-based recommendation with <b>citations</b></li>
            <li>Human <b>approval status</b> + version history</li>
          </ul>
        </div>
      </div>

      <div className="sec-head" style={{marginTop: '56px'}}><span className="sec-num">B /</span><h2>Inputs → system → outputs</h2></div>
      <p className="sec-lead">The end-to-end contract at a glance: what the system consumes, what it does with it, and what it emits.</p>
      <div className="io-flow">
        <div className="io-col">
          <div className="h">Inputs</div>
          <ul>
            <li>Frontal chest X-ray (DICOM/PNG)</li>
            <li>Age · Sex · View Position</li>
            <li>Optional: vitals, CBC, CRP, priors</li>
            <li>Retrieval corpus (ATS/IDSA, literature)</li>
          </ul>
        </div>
        <div className="io-arrow">→</div>
        <div className="io-col">
          <div className="h">System</div>
          <ul>
            <li>Perceive: classify + localize</li>
            <li>Explain: Grad-CAM</li>
            <li>Reason: multi-agent + RAG</li>
            <li>Verify: evidence + calibration</li>
            <li>Gate: human approval</li>
          </ul>
        </div>
        <div className="io-arrow">→</div>
        <div className="io-col">
          <div className="h">Outputs</div>
          <ul>
            <li>Diagnosis + differential</li>
            <li>Box + heatmap + confidence</li>
            <li>Cited recommendation</li>
            <li>Approved report (PDF/JSON/FHIR)</li>
          </ul>
        </div>
      </div>

      <div className="sec-head" style={{marginTop: '56px'}}><span className="sec-num">C /</span><h2>Scope — required vs stretch</h2></div>
      <p className="sec-lead">Ship the required core first as a working vertical slice. Stretch items are clearly separated so the team never confuses "nice to have" with "must pass evaluation."</p>
      <div className="scope-cols">
        <div className="scope core">
          <h4>Required core<span className="t">the hackathon deliverable</span></h4>
          <ul>
            <li>3-class classification on RSNA (fixed 70/15/15 split)</li>
            <li>Bounding-box localization (IoU / mAP)</li>
            <li>Grad-CAM heatmap + alignment validation</li>
            <li>Medical RAG over ATS/IDSA + literature (retrieval-only)</li>
            <li>Multi-agent reasoning (Dx / Evidence / Verifier / Report)</li>
            <li>Confidence calibration (ECE)</li>
            <li>Human-in-the-loop approve/revise</li>
            <li>Fully offline within 24 GB VRAM</li>
          </ul>
        </div>
        <div className="scope ext">
          <h4>Stretch / brownie<span className="t">only after core passes</span></h4>
          <ul>
            <li>Vision-language second opinion (CheXagent / MedGemma)</li>
            <li>Medical knowledge graph grounding</li>
            <li>Hybrid retrieval + cross-encoder rerank</li>
            <li>Ensemble detection (weighted-box-fusion)</li>
            <li>PACS/RIS/HL7/FHIR intake connectors</li>
            <li>RBAC + immutable audit trail</li>
            <li>TensorRT/ONNX inference optimization</li>
          </ul>
        </div>
      </div>

      <div className="sec-head" style={{marginTop: '56px'}}><span className="sec-num">D /</span><h2>How we measure success</h2></div>
      <p className="sec-lead">Every layer has an owning metric and a target. Nothing is "done" until its number is on the board.</p>
      <div className="metric-strip">
        <div className="mcard">
          <div className="mh">Perception</div>
          <div className="row"><b>Recall (pneumonia)</b><span className="v">maximize</span></div>
          <div className="row"><b>AUROC · F1</b><span className="v">discrimination</span></div>
          <div className="row"><b>mAP@0.5 · IoU</b><span className="v">localization</span></div>
        </div>
        <div className="mcard">
          <div className="mh">Trust</div>
          <div className="row"><b>ECE</b><span className="v">calibration</span></div>
          <div className="row"><b>CAM–box IoU</b><span className="v">explainability</span></div>
          <div className="row"><b>Faithfulness</b><span className="v">RAG grounding</span></div>
        </div>
        <div className="mcard">
          <div className="mh">System</div>
          <div className="row"><b>Tool-correctness</b><span className="v">agent trace</span></div>
          <div className="row"><b>VRAM peak</b><span className="v">≤ 24 GB</span></div>
          <div className="row"><b>HITL agreement</b><span className="v">end-to-end</span></div>
        </div>
      </div>

      <div className="sec-head" style={{marginTop: '56px'}}><span className="sec-num">E /</span><h2>Constraints &amp; guardrails</h2></div>
      <div className="divider"></div>
      <div className="brief-grid">
        <div className="brief-card">
          <div className="k">Hard constraints</div>
          <h3>Non-negotiable</h3>
          <ul>
            <li><b>Fully offline</b> — no cloud APIs or external inference</li>
            <li><b>24 GB VRAM</b> — everything coexists quantized</li>
            <li><b>Fixed RSNA split</b> — patientId-sorted, random_state 42</li>
            <li><b>Guidelines are retrieval-only</b> — never in eval set</li>
            <li><b>Human gate</b> before any final diagnosis</li>
          </ul>
        </div>
        <div className="brief-card">
          <div className="k">Safety framing</div>
          <h3>Research, not a device</h3>
          <p>This is a decision-support prototype for a hackathon, not a certified medical device. Any real clinical use needs regulatory validation, prospective evaluation, and qualified oversight.</p>
          <ul>
            <li>Recall-first: prefer a flagged uncertainty over a silent miss</li>
            <li>Every recommendation is cited and traceable</li>
            <li>Confidence is honest (calibrated), not decorative</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</main>



<main id="page-roadmap" className={`page ${activePage === 'roadmap' ? 'active' : ''}`}>
  <header className="phero">
    <div className="wrap">
      <span className="tag"><span className="status-dot" style={{animation: 'none'}}></span>Implementation roadmap · 10-person team · 5 vision + 5 agentic</span>
      <h1>The build plan for<br />a team of <span className="hi">ten</span></h1>
      <p className="sub">A parallel, contract-first plan. Two squads — <b>5 AI/ML/DL (Vision)</b> and <b>5 Agentic AI</b> — build their layers independently against fixed interfaces, test each layer in isolation, then integrate at defined checkpoints. Nobody is blocked waiting: the interface contracts let both squads mock the other side from day one.</p>
    </div>
  </header>

  
  <section style={{paddingTop: '20px'}}>
    <div className="wrap">
      <div className="sec-head"><span className="sec-num">01 /</span><h2>How we work — the operating rules</h2></div>
      <p className="sec-lead">Five rules that keep two squads and ten people moving in parallel without stepping on each other. Read these before touching code.</p>
      <div className="rules">
        <div className="rule"><h4>Contract-first, mock everything</h4><p>Every layer boundary has a frozen JSON schema (see §04). Build against the contract, not the other squad's code. Vision emits a stub bundle; agentic consumes a mock detector — both start on day one.</p></div>
        <div className="rule"><h4>Test the layer before you connect it</h4><p>No layer merges to <code>main</code> until its own metric gate is green in CI. Vision layers gate on recall/mAP/IoU; agentic layers gate on tool-correctness, faithfulness, and loop-free traces.</p></div>
        <div className="rule"><h4>Vertical slice first, then deepen</h4><p>Week 1 ends with a thin end-to-end path (dummy models, real graph) that runs from image to report. Everything after is replacing stubs with real components — the system is always runnable.</p></div>
        <div className="rule"><h4>One owner per layer, one reviewer cross-squad</h4><p>Each layer has a directly-responsible individual. Every PR gets one same-squad review (correctness) and one cross-squad review (contract compliance).</p></div>
        <div className="rule"><h4>Shared state is sacred</h4><p>The LangGraph state object is the single source of truth. Changes to its shape go through both squad leads. Everything reads/writes typed fields — no side channels.</p></div>
        <div className="rule"><h4>Observability from hour one</h4><p>Phoenix tracing + MLflow logging are wired in the skeleton, not bolted on later. If a step isn't traced, it didn't happen. Failure-mode tests are written alongside features, not after.</p></div>
      </div>
    </div>
  </section>

  
  <section>
    <div className="wrap">
      <div className="sec-head"><span className="sec-num">02 /</span><h2>The two squads &amp; who owns what</h2></div>
      <p className="sec-lead">Ten people, two squads, clear ownership. Roles are layer-aligned so responsibility maps directly onto the architecture. A rotating <b>Integration Lead</b> (one per squad) owns the seams between them.</p>
      <div className="team-split">
        <div className="squad vision">
          <div className="sh"><div className="badge">V</div><div><h3>Vision Squad · AI / ML / DL</h3><div className="cnt">5 people · perception, explainability, calibration, data</div></div></div>
          <div className="members">
            <div className="member"><span className="rid">V1</span><div className="mbody"><div className="role">Data &amp; MLOps Lead</div><div className="owns">Owns the frozen RSNA split, DICOM pipeline, DVC/MLflow, CI harness. <b>Layer: Input + infra</b></div></div></div>
            <div className="member"><span className="rid">V2</span><div className="mbody"><div className="role">Classification Engineer</div><div className="owns">ViT/ConvNeXt 3-class model, recall-first threshold, augmentation. <b>Layer: N2 classify</b></div></div></div>
            <div className="member"><span className="rid">V3</span><div className="mbody"><div className="role">Detection Engineer</div><div className="owns">YOLOv11 / RetinaNet boxes, weighted-box-fusion, IoU/mAP. <b>Layer: N2 detect</b></div></div></div>
            <div className="member"><span className="rid">V4</span><div className="mbody"><div className="role">Explainability &amp; Calibration</div><div className="owns">Grad-CAM++, CAM–box alignment, ECE / temperature scaling. <b>Layer: N3 + calib</b></div></div></div>
            <div className="member"><span className="rid">V5</span><div className="mbody"><div className="role">Preprocessing + Integration Lead</div><div className="owns">N1 preprocessing agent, serving (ONNX/TensorRT), owns the vision→agentic seam. <b>Layer: N1 + bridge</b></div></div></div>
          </div>
        </div>
        <div className="squad agentic">
          <div className="sh"><div className="badge">A</div><div><h3>Agentic Squad · Agentic AI</h3><div className="cnt">5 people · orchestration, RAG, verification, HITL, report</div></div></div>
          <div className="members">
            <div className="member"><span className="rid">A1</span><div className="mbody"><div className="role">Orchestration Lead</div><div className="owns">LangGraph supervisor, shared-state schema, routing, the reflection loop. <b>Layer: N5 core</b></div></div></div>
            <div className="member"><span className="rid">A2</span><div className="mbody"><div className="role">RAG Engineer</div><div className="owns">FAISS index, hybrid retrieval, rerank, citations, RAGAS eval. <b>Layer: N6</b></div></div></div>
            <div className="member"><span className="rid">A3</span><div className="mbody"><div className="role">Reasoning &amp; Prompts Engineer</div><div className="owns">Diagnosis + Evidence agents, prompt templates, structured output schemas. <b>Layer: N5 agents</b></div></div></div>
            <div className="member"><span className="rid">A4</span><div className="mbody"><div className="role">Verification Engineer</div><div className="owns">Verifier agent, evidence consistency, contradiction detection, escalation. <b>Layer: N7</b></div></div></div>
            <div className="member"><span className="rid">A5</span><div className="mbody"><div className="role">HITL + Report + Integration Lead</div><div className="owns">Streamlit dashboard, interrupt(), report generator, owns the agentic→vision seam. <b>Layer: N9 + N10 + bridge</b></div></div></div>
          </div>
        </div>
      </div>
      <div className="callout">
        <b>Why this split works</b>
        Ownership maps one-to-one onto the architecture layers, so there's never ambiguity about who fixes a failing gate. The two <em>Integration Leads</em> (V5 + A5) jointly own the interface contracts — they're the only people who can change a boundary schema, which keeps the seams stable while everyone else moves fast inside their layer.
      </div>
    </div>
  </section>

  
  <section>
    <div className="wrap">
      <div className="sec-head"><span className="sec-num">03 /</span><h2>The interface contracts</h2></div>
      <p className="sec-lead">These frozen boundaries are what let both squads work in parallel. Each is a typed object written into the shared LangGraph state. Agree on these in week 1; change them only through both Integration Leads.</p>
      <div className="ctable-wrap"><div className="ctable-scroll">
        <table className="ctable">
          <thead><tr><th>Boundary</th><th>Producer</th><th>Consumer</th><th>Contract (key fields)</th></tr></thead>
          <tbody>
            <tr><td><b>Study record</b></td><td className="own v">V1 · Input</td><td className="own v">V5 · N1</td><td className="io">image_tensor, age, sex, view_position, quality_ok</td></tr>
            <tr><td><b>Perception bundle</b></td><td className="own v">V2+V3 · N2</td><td className="own a">A1 · N5</td><td className="io">class, class_conf, boxes[], box_scores[], features</td></tr>
            <tr><td><b>Explanation</b></td><td className="own v">V4 · N3</td><td className="own a">A5 · N10</td><td className="io">heatmap_png, cam_box_iou</td></tr>
            <tr><td><b>Calibrated confidence</b></td><td className="own v">V4 · calib</td><td className="own a">A4 · N7</td><td className="io">calibrated_conf, ece_ref</td></tr>
            <tr><td><b>Metadata priors</b></td><td className="own a">A3 · N4</td><td className="own a">A1 · N5</td><td className="io">risk_priors{}</td></tr>
            <tr><td><b>Candidate diagnosis</b></td><td className="own a">A3 · Dx</td><td className="own a">A2 · Evidence</td><td className="io">dx_label, differential[], rationale</td></tr>
            <tr><td><b>Evidence bundle</b></td><td className="own a">A2 · N6</td><td className="own a">A4 · N7</td><td className="io">passages[], citations[], source_dates[]</td></tr>
            <tr><td><b>Verification result</b></td><td className="own a">A4 · N7</td><td className="own a">A5 · N9</td><td className="io">verdict(pass/revise), consistency, flags[]</td></tr>
            <tr><td><b>Approval</b></td><td className="own a">A5 · N9</td><td className="own a">A5 · N10</td><td className="io">status, reviewer_notes, edits[]</td></tr>
          </tbody>
        </table>
      </div></div>
      <div className="integration-note">◆ these nine objects are the entire contract surface between the two squads</div>
    </div>
  </section>

  
  <section>
    <div className="wrap">
      <div className="sec-head"><span className="sec-num">04 /</span><h2>Sprint-by-sprint plan</h2></div>
      <p className="sec-lead">Six sprints. Each shows what <span style={{color: '#6aa8e0'}}>Vision</span> and <span style={{color: '#e0a53e'}}>Agentic</span> build in parallel, the integration checkpoint that joins them, and the gate that must pass to advance. Click any sprint to expand.</p>

      <div className="sprints">

        <div className="sprint open">
          <div className="sprint-head" onClick={toggleAccordion} tabIndex="0" role="button"><div className="l"><div className="wk">Sprint 0 · foundation</div><h3>Contracts, skeleton &amp; the empty end-to-end run</h3><div className="obj">Before any modeling: freeze the data, freeze the contracts, and get a stubbed pipeline running image→report so integration is never a surprise.</div></div><div className="r"><span className="gate">GATE · empty graph runs green</span><div className="chev">›</div></div></div>
          <div className="sprint-body"><div className="sprint-inner">
            <div className="lane-work">
              <div className="wlane v"><div className="wh"><span className="dot"></span>Vision squad</div>
                <ul>
                  <li>V1: freeze RSNA <b>70/15/15</b> split (patientId, seed 42); DICOM→tensor pipeline; DVC + MLflow</li>
                  <li>V1: green CI harness + Phoenix tracing wired into skeleton</li>
                  <li>V5: N1 preprocessing stub returning correctly-shaped tensors</li>
                  <li>V2/V3: <b>dummy detector</b> emitting a valid perception bundle (random boxes)</li>
                </ul>
              </div>
              <div className="wlane a"><div className="wh"><span className="dot"></span>Agentic squad</div>
                <ul>
                  <li>A1: LangGraph skeleton with stub nodes N1–N10 + <b>shared-state schema</b></li>
                  <li>A1+A5: define + freeze all <b>9 interface contracts</b> with V5</li>
                  <li>A2: empty FAISS index scaffold; ingestion script shell</li>
                  <li>A5: Streamlit shell that renders a mock report bundle</li>
                </ul>
              </div>
            </div>
            <div className="sprint-foot">
              <div className="sf"><span className="h">Integration checkpoint</span><b>Stubbed image→report run</b> passes through all 10 nodes end-to-end</div>
              <div className="sf"><span className="h">Exit gate</span>Split hash pinned · contracts frozen · CI green</div>
            </div>
          </div></div>
        </div>

        <div className="sprint">
          <div className="sprint-head" onClick={toggleAccordion} tabIndex="0" role="button"><div className="l"><div className="wk">Sprint 1 · perception + retrieval</div><h3>Real classifier, real boxes, real index</h3><div className="obj">Both squads replace their biggest stub with a working component. No integration risk yet — everyone builds against the frozen contract.</div></div><div className="r"><span className="gate">GATE · recall + mAP + RAGAS targets</span><div className="chev">›</div></div></div>
          <div className="sprint-body"><div className="sprint-inner">
            <div className="lane-work">
              <div className="wlane v"><div className="wh"><span className="dot"></span>Vision squad</div>
                <ul>
                  <li>V2: fine-tune ViT/ConvNeXt 3-class classifier; <b>tune recall-first threshold</b></li>
                  <li>V3: train YOLOv11 + RetinaNet; compare val mAP; wire box schema</li>
                  <li>V5: full N1 pipeline (CLAHE, augment, quality gate); serving path</li>
                  <li>V1: per-model metric logging + a nightly eval run in CI</li>
                </ul>
              </div>
              <div className="wlane a"><div className="wh"><span className="dot"></span>Agentic squad</div>
                <ul>
                  <li>A2: chunk + embed ATS/IDSA + literature; build <b>FAISS index</b></li>
                  <li>A2: retriever tool returning passages + source IDs; RAGAS harness</li>
                  <li>A3: Diagnosis + Evidence agent prompts against <b>mock</b> perception bundle</li>
                  <li>A1: real routing between N5 agents; structured output schemas (Pydantic)</li>
                </ul>
              </div>
            </div>
            <div className="sprint-foot">
              <div className="sf"><span className="h">Integration checkpoint</span>Real perception bundle swapped in for the agentic mock — first true cross-squad handoff</div>
              <div className="sf"><span className="h">Exit gate</span>Recall ≥ τ · mAP@0.5 ≥ τ · RAG context-recall ≥ τ</div>
            </div>
          </div></div>
        </div>

        <div className="sprint">
          <div className="sprint-head" onClick={toggleAccordion} tabIndex="0" role="button"><div className="l"><div className="wk">Sprint 2 · explain + reason</div><h3>Grad-CAM alignment &amp; the reasoning core</h3><div className="obj">Vision proves its explanations land on the lesion; agentic wires the full four-agent reasoning team over real signals.</div></div><div className="r"><span className="gate">GATE · CAM-IoU + grounded output</span><div className="chev">›</div></div></div>
          <div className="sprint-body"><div className="sprint-inner">
            <div className="lane-work">
              <div className="wlane v"><div className="wh"><span className="dot"></span>Vision squad</div>
                <ul>
                  <li>V4: Grad-CAM++ over the classifier; overlay export for the report</li>
                  <li>V4: <b>measure CAM–box IoU</b> (the explainability brownie point)</li>
                  <li>V4: temperature scaling; <b>ECE</b> reported; expose calibrated_conf</li>
                  <li>V2/V3: error analysis on false negatives; targeted re-training</li>
                </ul>
              </div>
              <div className="wlane a"><div className="wh"><span className="dot"></span>Agentic squad</div>
                <ul>
                  <li>A1: serve Qwen2.5 14B 4-bit via vLLM/Ollama within budget</li>
                  <li>A3: full Diagnosis→Evidence flow over <b>real</b> boxes + priors</li>
                  <li>A4: first Verifier pass — evidence-answer consistency check</li>
                  <li>A2: hybrid retrieval + cross-encoder rerank (stretch)</li>
                </ul>
              </div>
            </div>
            <div className="sprint-foot">
              <div className="sf"><span className="h">Integration checkpoint</span>Explanation + calibrated confidence flow into the reasoning bundle</div>
              <div className="sf"><span className="h">Exit gate</span>CAM–box IoU logged · no unsupported claims in reasoning output</div>
            </div>
          </div></div>
        </div>

        <div className="sprint">
          <div className="sprint-head" onClick={toggleAccordion} tabIndex="0" role="button"><div className="l"><div className="wk">Sprint 3 · verify + gate</div><h3>Reflection loop &amp; the human checkpoint</h3><div className="obj">Close the self-correction loop and stand up the clinician review. This is where the system becomes trustworthy, not just capable.</div></div><div className="r"><span className="gate">GATE · loop-free trace + HITL live</span><div className="chev">›</div></div></div>
          <div className="sprint-body"><div className="sprint-inner">
            <div className="lane-work">
              <div className="wlane v"><div className="wh"><span className="dot"></span>Vision squad</div>
                <ul>
                  <li>V4: finalize calibration; reliability curves in the dashboard</li>
                  <li>V1: package models as ONNX/TensorRT; measure <b>VRAM peak</b></li>
                  <li>V5: harden N1 edge cases (lateral views, corrupt files)</li>
                  <li>V2/V3: freeze checkpoints; register final models in MLflow</li>
                </ul>
              </div>
              <div className="wlane a"><div className="wh"><span className="dot"></span>Agentic squad</div>
                <ul>
                  <li>A4: full Verifier + <b>reflection back-edge</b> (bounded retries) to N5</li>
                  <li>A4: contradiction detection + escalation logic</li>
                  <li>A5: <b>interrupt()</b> at N9; Streamlit review UI (heatmap, boxes, evidence, conf.)</li>
                  <li>A5: approve/revise/reject routing back into the graph</li>
                </ul>
              </div>
            </div>
            <div className="sprint-foot">
              <div className="sf"><span className="h">Integration checkpoint</span>Full loop: reason → verify → (revise ↺) → human gate → resume</div>
              <div className="sf"><span className="h">Exit gate</span>Loop-free / bounded trace in Phoenix · human gate blocks final · revise re-enters graph</div>
            </div>
          </div></div>
        </div>

        <div className="sprint">
          <div className="sprint-head" onClick={toggleAccordion} tabIndex="0" role="button"><div className="l"><div className="wk">Sprint 4 · assemble + optimize</div><h3>Report generator, full eval &amp; the 24 GB budget</h3><div className="obj">Assemble the final artifact, run the complete evaluation harness on the frozen test set, and make the whole thing fit and run offline.</div></div><div className="r"><span className="gate">GATE · all layer gates green</span><div className="chev">›</div></div></div>
          <div className="sprint-body"><div className="sprint-inner">
            <div className="lane-work">
              <div className="wlane v"><div className="wh"><span className="dot"></span>Vision squad</div>
                <ul>
                  <li>V1: run full perception eval on the <b>frozen test split</b>; log to MLflow</li>
                  <li>V4: explainability + calibration validation report</li>
                  <li>V1/V5: profile end-to-end VRAM; quantize to fit alongside the 14B reasoner</li>
                  <li>V-all: write failure-mode tests (OOD, corrupt, adversarial image)</li>
                </ul>
              </div>
              <div className="wlane a"><div className="wh"><span className="dot"></span>Agentic squad</div>
                <ul>
                  <li>A5: N10 report generator (PDF + JSON + FHIR) with all fields</li>
                  <li>A4/A2: DeepEval suite as a <b>CI deployment gate</b> across every layer</li>
                  <li>A1: agent-trace tests (tool-correctness, step count, no runaway cost)</li>
                  <li>A-all: prompt-injection + RAG-security guardrails</li>
                </ul>
              </div>
            </div>
            <div className="sprint-foot">
              <div className="sf"><span className="h">Integration checkpoint</span>Complete system run on test split, report generated, every gate scored</div>
              <div className="sf"><span className="h">Exit gate</span>All 8 metric layers green · peak VRAM ≤ 24 GB · report validates</div>
            </div>
          </div></div>
        </div>

        <div className="sprint">
          <div className="sprint-head" onClick={toggleAccordion} tabIndex="0" role="button"><div className="l"><div className="wk">Sprint 5 · ship</div><h3>Package, demo &amp; dry-run</h3><div className="obj">Dockerize for a one-command offline boot, rehearse the demo, and lock the submission.</div></div><div className="r"><span className="gate">GATE · offline demo boots clean</span><div className="chev">›</div></div></div>
          <div className="sprint-body"><div className="sprint-inner">
            <div className="lane-work">
              <div className="wlane v"><div className="wh"><span className="dot"></span>Vision squad</div>
                <ul>
                  <li>V1: Docker image with pinned deps + model weights baked in</li>
                  <li>V5: cold-start test on a clean 24 GB machine, fully airgapped</li>
                  <li>V-all: metric one-pager for the judges (recall, mAP, IoU, ECE, CAM-IoU)</li>
                </ul>
              </div>
              <div className="wlane a"><div className="wh"><span className="dot"></span>Agentic squad</div>
                <ul>
                  <li>A5: end-to-end demo script + sample cases (normal, opacity, edge)</li>
                  <li>A1/A5: trace + eval dashboard for the judges to inspect</li>
                  <li>A-all: architecture walkthrough deck from the Console page</li>
                </ul>
              </div>
            </div>
            <div className="sprint-foot">
              <div className="sf"><span className="h">Integration checkpoint</span>Full team dry-run: image in → approved report out, offline, timed</div>
              <div className="sf"><span className="h">Exit gate</span>One-command boot · demo rehearsed · submission locked</div>
            </div>
          </div></div>
        </div>

      </div>
    </div>
  </section>

  
  <section>
    <div className="wrap">
      <div className="sec-head"><span className="sec-num">05 /</span><h2>What to watch — risks &amp; dependencies</h2></div>
      <p className="sec-lead">The failure modes most likely to sink a 10-person build, and where the hard dependencies sit. Assign an owner to each before Sprint 1.</p>
      <div className="dep-grid">
        <div className="depcard"><div className="dn">Risk 01</div><h4>VRAM contention</h4><ol><li>14B reasoner + ViT + detector + FAISS must coexist in 24 GB</li><li>Owner: V1 — profile early, quantize aggressively</li><li>Fallback: drop to Qwen 7B / Llama 8B reasoner</li></ol></div>
        <div className="depcard"><div className="dn">Risk 02</div><h4>Contract drift</h4><ol><li>A boundary schema change silently breaks the other squad</li><li>Owner: V5 + A5 — changes only via both leads</li><li>Guard: contract tests in CI on every PR</li></ol></div>
        <div className="depcard"><div className="dn">Risk 03</div><h4>Reflection loops</h4><ol><li>Verifier↔Diagnosis can loop and burn tokens/time</li><li>Owner: A4 — hard retry cap + step budget</li><li>Guard: Phoenix loop-detection test</li></ol></div>
        <div className="depcard"><div className="dn">Dep 01</div><h4>Frozen split first</h4><ol><li>Nothing trains until the split is pinned (V1, Sprint 0)</li><li>Blocks: all of Vision squad</li></ol></div>
        <div className="depcard"><div className="dn">Dep 02</div><h4>Contracts before parallel work</h4><ol><li>The 9 interface objects gate parallel development</li><li>Blocks: cross-squad handoffs from Sprint 1</li></ol></div>
        <div className="depcard"><div className="dn">Dep 03</div><h4>Calibration before verification</h4><ol><li>N7 needs calibrated confidence from V4 to escalate correctly</li><li>Sequencing: V4 calib lands Sprint 2, A4 verify consumes Sprint 3</li></ol></div>
      </div>
      <div className="callout">
        <b>The one thing that must not slip</b>
        Sprint 0's contract freeze. Everything parallel depends on it. If the 9 interface objects aren't agreed and mocked by the end of week 1, the two squads start colliding and the 10-person parallelism collapses into serial waiting. Protect that checkpoint above all others.
      </div>
    </div>
  </section>
</main>



<ProgressPage active={activePage === 'progress'} />

<footer>
  <div className="wrap">
    <div className="foot">
      <div>
        <span className="brand" style={{fontSize: '14px'}}><span className="status-dot" style={{animation: 'none'}}></span>PS<b>·05</b> / IMAGING-DX-AGENT · BUILD CONSOLE</span>
        <p className="fnote">A working blueprint for an agentic chest-X-ray diagnosis system on the RSNA benchmark. <b>Perception is deterministic, reasoning is grounded, oversight is mandatory.</b> Build vertical slices, gate every layer, keep it all offline within the VRAM budget.</p>
        <span className="gpubadge"><span className="d"></span>TARGET · NVIDIA 24 GB VRAM · fully local · fully offline</span>
      </div>
      <p className="disc">Reference architecture for a hackathon build, not a medical device. Any real clinical use requires regulatory validation, prospective evaluation, and qualified oversight. The RSNA split is the fixed evaluation benchmark; guidelines &amp; literature are retrieval-only.</p>
    </div>
  </div>
</footer>
    </>
  );
}
