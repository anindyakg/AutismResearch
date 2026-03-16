"use client";

// Matrix Data representing Amygdala, PFC, Temporal, Cerebellum
const matrixTypical = [
    [0.0, 0.8, 0.3, 0.2],
    [0.8, 0.0, 0.6, 0.4],
    [0.3, 0.6, 0.0, 0.5],
    [0.2, 0.4, 0.5, 0.0]
];

const matrixAutistic = [
    [0.0, 0.4, 0.1, 0.1], // Hypoconnectivity long-range
    [0.4, 0.0, 0.3, 0.2],
    [0.1, 0.3, 0.0, 0.8], // Hyperconnectivity focal
    [0.1, 0.2, 0.8, 0.0]
];

// Calculate Delta
const matrixDelta = [
    [0.0, -0.4, -0.2, -0.1],
    [-0.4, 0.0, -0.3, -0.2],
    [-0.2, -0.3, 0.0, +0.3],
    [-0.1, -0.2, +0.3, 0.0]
];

// Color scale functions
function scaleTypical(val: number) {
    return `rgba(255, 255, 255, ${val * 0.5})`;
}

function scaleAutistic(val: number) {
    return `rgba(255, 255, 255, ${val * 0.5})`;
}

function scaleDelta(val: number) {
    if (val === 0) return 'rgba(255,255,255,0.02)';
    if (val > 0) return `rgba(0, 229, 255, ${Math.abs(val) * 1.5})`; // Blue for hyper
    return `rgba(138, 43, 226, ${Math.abs(val) * 1.5})`; // Purple for hypo
}

export default function ConnectivityViz() {
    
    // Helper to render a matrix grid
    const renderMatrix = (matrix: number[][], colorFn: (v: number) => string, typeClass: string) => (
        <div className={`matrix-grid ${typeClass}`}>
            {matrix.map((row, rIdx) => 
                row.map((val, cIdx) => (
                    <div 
                        key={`${rIdx}-${cIdx}`}
                        className="matrix-cell"
                        style={{ backgroundColor: colorFn(val) }}
                    >
                        {val.toFixed(1)}
                    </div>
                ))
            )}
        </div>
    );

    return (
        <section id="connectivity" className="section">
            <div className="section-header">
                <h2>Graphing Connectivity Differences</h2>
                <p>Computing the delta matrix: ΔConnectivity = ASD_matrix - Typical_matrix.</p>
            </div>

            <div className="matrix-container glass-panel">
                <div className="matrix-viz">
                    <div className="matrix-header">Typical Brain Model</div>
                    {renderMatrix(matrixTypical, scaleTypical, 'typical')}
                    <div className="matrix-note">Strong long-range connectivity</div>
                </div>
                
                <div className="matrix-operator">−</div>
                
                <div className="matrix-viz">
                    <div className="matrix-header">Autistic Brain Model</div>
                    {renderMatrix(matrixAutistic, scaleAutistic, 'autistic')}
                    <div className="matrix-note">Increased local, reduced long-range</div>
                </div>

                <div className="matrix-operator">=</div>

                <div className="matrix-viz highlight">
                    <div className="matrix-header text-gradient">Δ Difference Map</div>
                    {renderMatrix(matrixDelta, scaleDelta, 'delta')}
                    <div className="matrix-note">Training target for our AI</div>
                </div>
            </div>
        </section>
    );
}
