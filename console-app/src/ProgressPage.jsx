import React from 'react';

export default function ProgressPage({ active }) {
  if (!active) return null;

  return (
    <main id="page-progress" className="page active">
      <header className="phero">
        <div className="wrap">
          <span className="tag"><span className="status-dot" style={{ animation: 'none' }}></span>LIVE UPDATES · ARCHITECTURE</span>
          <h1><span className="lo">Project</span> <span className="hi">Progress & Plan</span></h1>
          <p className="sub">Detailed architectural flows for the model pipelines and multi-agent coordination system, including the final diagnostic report checklist.</p>
        </div>
      </header>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-num">01</span>
            <h2>Chest X-Ray Analysis Agent</h2>
          </div>
          <p className="sec-lead">The core deep learning pipeline fine-tuned on vinDR-CXR and RSNA. It extracts multi-scale features to simultaneously classify pneumonia and generate bounding box prompts for segmentation.</p>
          <div className="divider"></div>

          <div className="arch">
            {/* Input & Preprocessing */}
            <div className="arch-lane">
              <div className="lane-label">
                <span className="lx">STEP 1</span>
                <span>INPUT</span>
              </div>
              <div className="lane-nodes">
                <div className="node">
                  <div className="nid">IN</div>
                  <h4>Chest X-Ray</h4>
                  <p>Raw DICOM or PNG input</p>
                </div>
                <div className="node verify">
                  <div className="nid">PRE</div>
                  <h4>Image Preprocessing</h4>
                  <p>Normalization, resizing, and contrast enhancement</p>
                </div>
              </div>
            </div>

            {/* Backbone & Neck */}
            <div className="arch-lane">
              <div className="lane-label">
                <span className="lx">STEP 2</span>
                <span>FEATURE EXTRACT</span>
              </div>
              <div className="lane-nodes">
                <div className="node hitl">
                  <div className="nid">B-BONE</div>
                  <h4>DenseNet121</h4>
                  <p>RadImageNet Backbone</p>
                  <span className="tag2">Multi-scale Features</span>
                </div>
                <div className="node hitl">
                  <div className="nid">NECK</div>
                  <h4>YOLO11 Neck</h4>
                  <p>PAN-FPN</p>
                  <span className="tag2">Shared Representation</span>
                </div>
              </div>
            </div>

            {/* Heads */}
            <div className="arch-lane">
              <div className="lane-label">
                <span className="lx">STEP 3</span>
                <span>DUAL BRANCH</span>
              </div>
              <div className="lane-nodes">
                <div className="node">
                  <div className="nid">CLS</div>
                  <h4>Classification Branch</h4>
                  <p>Multi-label Disease Scores</p>
                </div>
                <div className="node">
                  <div className="nid">DET</div>
                  <h4>Detection Branch</h4>
                  <p>Bounding Boxes, Confidence, Disease Class</p>
                </div>
              </div>
            </div>

            {/* Segmentation */}
            <div className="arch-lane">
              <div className="lane-label">
                <span className="lx">STEP 4</span>
                <span>SEGMENTATION</span>
              </div>
              <div className="lane-nodes">
                <div className="node verify">
                  <div className="nid">PRMPT</div>
                  <h4>Bounding Box Prompt</h4>
                  <p>Guides the segmentation model</p>
                </div>
                <div className="node hitl">
                  <div className="nid">SAM</div>
                  <h4>MedSAM</h4>
                  <p>Medical Segment Anything Model</p>
                  <span className="tag2">Segmentation Mask</span>
                </div>
              </div>
            </div>

            {/* Output */}
            <div className="arch-lane">
              <div className="lane-label">
                <span className="lx">STEP 5</span>
                <span>OUTPUT</span>
              </div>
              <div className="lane-nodes">
                <div className="node">
                  <div className="nid">OUT</div>
                  <h4>Clinical Analysis</h4>
                  <p>Measurements + Explainability + Report</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-num">02</span>
            <h2>Multi-Agent Clinical Reasoning</h2>
          </div>
          <p className="sec-lead">The downstream cognitive architecture. Specialized agents consume the model's output, retrieve medical evidence, verify the findings, and optionally trigger a fine-tuning loop if confidence is low before final human approval.</p>
          <div className="divider"></div>

          <div className="swim">
            {/* Input Layer */}
            <div className="swim-row">
              <div className="swim-lbl">
                <span className="t">SOURCE</span>
                <span className="s">Model Output</span>
              </div>
              <div className="swim-cells">
                <div className="cell input">
                  <div className="cid">IN</div>
                  <h4>Chest X-Ray Agent Report</h4>
                  <div className="sub">Raw Clinical Analysis</div>
                  <ul>
                    <li>Pneumonia Classification</li>
                    <li>Bounding Boxes & Masks</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Reasoning Layer */}
            <div className="swim-row">
              <div className="swim-lbl">
                <span className="t">REASONING</span>
                <span className="s">Agent Layer</span>
              </div>
              <div className="swim-cells">
                <div className="cell agent">
                  <div className="cid">A1</div>
                  <h4>Explainability Agent</h4>
                  <div className="sub">Grad-CAM Alignment</div>
                  <ul>
                    <li>Validates heatmap regions</li>
                  </ul>
                </div>
                <div className="cell agent">
                  <div className="cid">A2</div>
                  <h4>Patient Meta Data Agent</h4>
                  <div className="sub">Contextualization</div>
                  <ul>
                    <li>Age, Sex, History</li>
                  </ul>
                </div>
                <div className="cell agent">
                  <div className="cid">A3</div>
                  <h4>Clinical Reasoning Agent</h4>
                  <div className="sub">Multi-Agent Synthesizer</div>
                  <ul>
                    <li>Produces draft diagnosis</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Knowledge Layer */}
            <div className="swim-row">
              <div className="swim-lbl">
                <span className="t">KNOWLEDGE</span>
                <span className="s">RAG Layer</span>
              </div>
              <div className="swim-cells">
                <div className="cell rag">
                  <div className="cid">K1</div>
                  <h4>Medical RAG Agent</h4>
                  <div className="sub">Evidence Retrieval</div>
                  <ul>
                    <li>Query medical guidelines</li>
                    <li>Verify literature support</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Verification Layer */}
            <div className="swim-row">
              <div className="swim-lbl">
                <span className="t">VERIFY</span>
                <span className="s">Quality Gate</span>
              </div>
              <div className="swim-cells">
                <div className="cell verify">
                  <div className="cid">V1</div>
                  <h4>Verification Gate</h4>
                  <div className="sub">Accuracy Check</div>
                  <ul>
                    <li>If Failed: Trigger Re-run / Fine-tune</li>
                    <li>If Passed: Proceed to report</li>
                  </ul>
                </div>
                <div className="cell report">
                  <div className="cid">R1</div>
                  <h4>Clinical Verification Agent</h4>
                  <div className="sub">Draft Final Report</div>
                  <ul>
                    <li>Collate all verified data</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Human Layer */}
            <div className="swim-row">
              <div className="swim-lbl">
                <span className="t">APPROVAL</span>
                <span className="s">Human-in-the-loop</span>
              </div>
              <div className="swim-cells">
                <div className="cell human">
                  <div className="cid">H1</div>
                  <h4>Human Radiologist</h4>
                  <div className="sub">Final Sign-off</div>
                  <ul>
                    <li>Review Evidence & Heatmaps</li>
                    <li>Approve / Reject</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-num">03</span>
            <h2>Final Diagnostic Report</h2>
          </div>
          <p className="sec-lead">The culminating artifact produced by the multi-agent system after human approval. This is the exact structure of the finalized report output.</p>
          <div className="divider"></div>

          <div style={{ maxWidth: '400px', background: '#385723', borderRadius: '12px', padding: '2px', border: '1px solid var(--line)', margin: '0 auto' }}>
            <div style={{ background: '#e2efd9', borderRadius: '10px', padding: '24px', color: '#385723', fontFamily: 'var(--sans)' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', borderBottom: '2px solid rgba(56,87,35,0.2)', paddingBottom: '12px', marginBottom: '16px', color: '#385723', textAlign: 'center' }}>Final Diagnostic Report</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '15px', fontWeight: '600', lineHeight: '2' }}>
                <li><span style={{ marginRight: '8px' }}>✔️</span> Pneumonia Classification</li>
                <li><span style={{ marginRight: '8px' }}>✔️</span> Lesion Bounding Box</li>
                <li><span style={{ marginRight: '8px' }}>✔️</span> Grad-CAM Heatmap</li>
                <li><span style={{ marginRight: '8px' }}>✔️</span> Confidence Score</li>
                <li><span style={{ marginRight: '8px' }}>✔️</span> Evidence-Based Recommendation</li>
                <li><span style={{ marginRight: '8px' }}>✔️</span> Human Approval Status</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
