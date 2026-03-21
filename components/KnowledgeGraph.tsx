"use client";

import { useState } from 'react';

const knowledgeGraphData: Record<string, any> = {
    amygdala: {
        title: "Amygdala",
        image: "/amygdala.png",
        finding: "Autistic individuals often show altered connectivity between the amygdala and prefrontal cortex, heavily affecting social-emotional processing, gaze aversion, and threat evaluation.",
        genes: "SHANK3, NRXN1",
        behaviors: "Social communication, Anxiety, Sensory processing",
        paper1: { text: "PMID: 15156134 (Amaral et al., 2003) - The amygdala, social behavior, and danger detection", url: "https://pubmed.ncbi.nlm.nih.gov/15156134/" },
        paper2: { text: "PMID: 21971168 (Gotts et al., 2012) - Reduced neural connectivity in autism", url: "https://pubmed.ncbi.nlm.nih.gov/21971168/" }
    },
    pfc: {
        title: "Prefrontal Cortex (PFC)",
        image: "/pfc.png",
        finding: "Evidence points to early overgrowth in the medial Prefrontal Cortex, followed by hypoconnectivity with temporal and limbic regions. Explains differences in executive functioning.",
        genes: "CNTNAP2, CHD8",
        behaviors: "Executive function, Cognitive flexibility",
        paper1: { text: "PMID: 22002166 (Courchesne et al., 2011) - Brain growth across the life span in autism", url: "https://pubmed.ncbi.nlm.nih.gov/22002166/" },
        paper2: { text: "PMID: 25192593 (Uddin et al., 2014) - Salience network classification of symptom severity", url: "https://pubmed.ncbi.nlm.nih.gov/25192593/" }
    },
    temporal: {
        title: "Temporal Lobe",
        image: "/temporal.png",
        finding: "Reduced specialization in the superior temporal sulcus (STS) correlates with variations in processing biological motion and voice recognition.",
        genes: "MET, SHANK3",
        behaviors: "Language delay, Face processing",
        paper1: { text: "PMID: 11498070 (Pelphrey et al., 2002) - Brain activity during social processing", url: "https://pubmed.ncbi.nlm.nih.gov/11498070/" },
        paper2: { text: "PMID: 15302888 (Gervais et al., 2004) - Abnormal processing of social brain network", url: "https://pubmed.ncbi.nlm.nih.gov/15302888/" }
    },
    cerebellum: {
        title: "Cerebellum",
        image: "/cerebellum.png",
        finding: "Purkinje cell reductions in the cerebellum are among the most consistent pathological findings. This affects not just motor control, but complex cognitive timing and predictive coding.",
        genes: "PTEN, TSC1/2",
        behaviors: "Motor coordination, Repetitive behaviors",
        paper1: { text: "PMID: 9811357 (Courchesne et al., 1999) - Brain weight and size scaling", url: "https://pubmed.ncbi.nlm.nih.gov/9811357/" },
        paper2: { text: "PMID: 23616615 (Wang et al., 2014) - Atypical cerebellar connectivity", url: "https://pubmed.ncbi.nlm.nih.gov/23616615/" }
    }
};

export default function KnowledgeGraph() {
    const [activeRegion, setActiveRegion] = useState('amygdala');
    
    const data = knowledgeGraphData[activeRegion];

    return (
        <section id="knowledge-graph" className="section">
            <div className="section-header">
                <h2>Brain Difference Explorer</h2>
                <p>Our MVP mapping research findings into an interactive graph. Select a region to see AI-extracted insights.</p>
            </div>
            
            <div className="kg-container glass-panel">
                {/* Sidebar */}
                <div className="kg-sidebar">
                    <h3>Brain Regions</h3>
                    <ul className="region-list" id="region-list">
                        {[
                            { id: 'amygdala', label: 'Amygdala' },
                            { id: 'pfc', label: 'Prefrontal Cortex' },
                            { id: 'temporal', label: 'Temporal Lobe' },
                            { id: 'cerebellum', label: 'Cerebellum' }
                        ].map((region) => (
                            <li 
                                key={region.id}
                                onClick={() => setActiveRegion(region.id)}
                                className={activeRegion === region.id ? 'active' : ''}
                            >
                                {region.label}
                            </li>
                        ))}
                    </ul>
                </div>
                
                {/* Main Content Area */}
                <div className="kg-main" id="kg-content">
                    {data.image && (
                        <div style={{ marginBottom: '2rem', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', background: 'var(--bg-color-alt)' }}>
                            <img src={data.image} alt={data.title} style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block' }} />
                        </div>
                    )}
                    <h3 className="kg-node-title">
                        {data.title}
                    </h3>
                    <p className="kg-finding">
                        "{data.finding}"
                    </p>
                    
                    <div className="kg-meta">
                        <div className="meta-col">
                            <h4>Associated Genes</h4>
                            <ul>
                                <li>{data.genes}</li>
                            </ul>
                        </div>
                        <div className="meta-col">
                            <h4>Affected Behaviors</h4>
                            <ul>
                                <li>{data.behaviors}</li>
                            </ul>
                        </div>
                        <div className="meta-col">
                            <h4>Supporting Lit.</h4>
                            <ul>
                                <li><a href={data.paper1.url} target="_blank" rel="noopener noreferrer" className="paper-link">📄 {data.paper1.text}</a></li>
                                <li><a href={data.paper2.url} target="_blank" rel="noopener noreferrer" className="paper-link">📄 {data.paper2.text}</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
