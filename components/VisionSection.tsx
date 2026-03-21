export default function VisionSection() {
    return (
        <section id="vision" className="section text-center">
            <div className="vision-content">
                <div className="badge badge-purple">Long-term Vision</div>
                <h2>Graph Neural Networks Mimicking Autism</h2>
                <p className="lead">
                    Instead of a standard ANN (Input → Dense → Output), we encode biological reality into the architecture.
                </p>
                
                <div className="ann-diagram">
                    <div className="ann-layer">
                        <span className="layer-title">Input</span>
                        <div className="nodes">
                            <div className="node"></div>
                            <div className="node"></div>
                            <div className="node"></div>
                        </div>
                    </div>
                    
                    <div className="ann-arrow">→</div>
                    
                    <div className="ann-layer modified">
                        <span className="layer-title">Local Dense Layer</span>
                        <span className="layer-subtitle">Stronger/Hyper connected</span>
                        <div className="nodes">
                            <div className="node"></div>
                            <div className="node"></div>
                        </div>
                    </div>
                    
                    <div className="ann-arrow">→</div>
                    
                    <div className="ann-layer modified-hypo">
                        <span className="layer-title">Global Layer</span>
                        <span className="layer-subtitle">Weaker/Hypo connected</span>
                        <div className="nodes">
                            <div className="node"></div>
                            <div className="node"></div>
                            <div className="node"></div>
                            <div className="node"></div>
                        </div>
                    </div>
                    
                    <div className="ann-arrow">→</div>
                    
                    <div className="ann-layer">
                        <span className="layer-title">Output</span>
                        <div className="nodes">
                            <div className="node"></div>
                            <div className="node"></div>
                        </div>
                    </div>
                </div>

                <p style={{marginTop: '2rem', color: '#a0a0a0', maxWidth: '600px', marginInline: 'auto'}}>
                    By aggregating neuroscience research into a knowledge graph, we build accurate connectivity models that train AI to simulate autistic cognition natively. <strong style={{color: '#f0f0f0'}}>In the future, this same graph-based framework could be extended to model other neurological conditions, such as Alzheimer's and Parkinson's disease.</strong>
                </p>
            </div>
        </section>
    );
}
