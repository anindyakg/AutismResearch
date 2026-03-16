export default function DataSources() {
    return (
        <section id="data-sources" className="section">
            <div className="section-header">
                <h2>Open Data Infrastructure</h2>
                <p>Powering our computational models with the world's leading open neuroscience datasets.</p>
            </div>
            
            <div className="grid-3">
                <div className="data-card glass-panel">
                    <div className="card-icon">🧠</div>
                    <h3>ABIDE Dataset</h3>
                    <p>The Autism Brain Imaging Data Exchange. Contains fMRI scans and connectivity matrices comparing autistic vs neurotypical subjects.</p>
                </div>
                <div className="data-card glass-panel">
                    <div className="card-icon">📊</div>
                    <h3>OpenNeuro</h3>
                    <p>A free and open platform for analyzing and sharing neuroimaging data, including MRI, EEG, and fMRI.</p>
                </div>
                <div className="data-card glass-panel">
                    <div className="card-icon">📚</div>
                    <h3>PubMed Integration</h3>
                    <p>Automated ingestion pipeline extracting scientific findings, genes (SHANK3, NRXN1), and behavioral links.</p>
                </div>
            </div>
        </section>
    );
}
