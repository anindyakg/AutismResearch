// Knowledge Graph Data
const knowledgeGraphData = {
    amygdala: {
        title: "Amygdala",
        finding: "Autistic individuals often show altered connectivity between the amygdala and prefrontal cortex, heavily affecting social-emotional processing, gaze aversion, and threat evaluation.",
        genes: "SHANK3, NRXN1",
        behaviors: "Social communication, Anxiety, Sensory processing",
        paper1: { text: "PMID: 15156134 (Amaral et al., 2003) - The amygdala, social behavior, and danger detection", url: "https://pubmed.ncbi.nlm.nih.gov/15156134/" },
        paper2: { text: "PMID: 21971168 (Gotts et al., 2012) - Reduced neural connectivity in autism", url: "https://pubmed.ncbi.nlm.nih.gov/21971168/" }
    },
    pfc: {
        title: "Prefrontal Cortex (PFC)",
        finding: "Evidence points to early overgrowth in the medial Prefrontal Cortex, followed by hypoconnectivity with temporal and limbic regions. Explains differences in executive functioning.",
        genes: "CNTNAP2, CHD8",
        behaviors: "Executive function, Cognitive flexibility",
        paper1: { text: "PMID: 22002166 (Courchesne et al., 2011) - Brain growth across the life span in autism", url: "https://pubmed.ncbi.nlm.nih.gov/22002166/" },
        paper2: { text: "PMID: 25192593 (Uddin et al., 2014) - Salience network classification of symptom severity", url: "https://pubmed.ncbi.nlm.nih.gov/25192593/" }
    },
    temporal: {
        title: "Temporal Lobe",
        finding: "Reduced specialization in the superior temporal sulcus (STS) correlates with variations in processing biological motion and voice recognition.",
        genes: "MET, SHANK3",
        behaviors: "Language delay, Face processing",
        paper1: { text: "PMID: 11498070 (Pelphrey et al., 2002) - Brain activity during social processing", url: "https://pubmed.ncbi.nlm.nih.gov/11498070/" },
        paper2: { text: "PMID: 15302888 (Gervais et al., 2004) - Abnormal processing of social brain network", url: "https://pubmed.ncbi.nlm.nih.gov/15302888/" }
    },
    cerebellum: {
        title: "Cerebellum",
        finding: "Purkinje cell reductions in the cerebellum are among the most consistent pathological findings. This affects not just motor control, but complex cognitive timing and predictive coding.",
        genes: "PTEN, TSC1/2",
        behaviors: "Motor coordination, Repetitive behaviors",
        paper1: { text: "PMID: 9811357 (Courchesne et al., 1999) - Brain weight and size scaling", url: "https://pubmed.ncbi.nlm.nih.gov/9811357/" },
        paper2: { text: "PMID: 23616615 (Wang et al., 2014) - Atypical cerebellar connectivity", url: "https://pubmed.ncbi.nlm.nih.gov/23616615/" }
    }
};

// Render KG Content
function renderKG(regionId) {
    const data = knowledgeGraphData[regionId];
    const contentDiv = document.getElementById('kg-content');
    
    // Add a quick fade out/in effect
    contentDiv.style.opacity = '0';
    
    setTimeout(() => {
        contentDiv.innerHTML = `
            <h3 class="kg-node-title"><span class="node-dot" style="width:16px;height:16px;background:var(--accent-neon-blue);border-radius:50%;display:inline-block;box-shadow:0 0 10px var(--accent-neon-blue);"></span> ${data.title}</h3>
            <p class="kg-finding">"${data.finding}"</p>
            <div class="kg-meta">
                <div class="meta-col">
                    <h4>Associated Genes</h4>
                    <ul>
                        <li>${data.genes}</li>
                    </ul>
                </div>
                <div class="meta-col">
                    <h4>Affected Behaviors</h4>
                    <ul>
                        <li>${data.behaviors}</li>
                    </ul>
                </div>
                <div class="meta-col">
                    <h4>Supporting Lit.</h4>
                    <ul>
                        <li><a href="${data.paper1.url}" target="_blank" rel="noopener noreferrer" class="paper-link" title="Open Research Article on PubMed">📄 ${data.paper1.text}</a></li>
                        <li><a href="${data.paper2.url}" target="_blank" rel="noopener noreferrer" class="paper-link" title="Open Research Article on PubMed">📄 ${data.paper2.text}</a></li>
                    </ul>
                </div>
            </div>
        `;
        contentDiv.style.transition = 'opacity 0.3s ease';
        contentDiv.style.opacity = '1';
    }, 150);
}

// KG Event Listeners
document.querySelectorAll('.region-list li').forEach(item => {
    item.addEventListener('click', (e) => {
        // Update active class
        document.querySelectorAll('.region-list li').forEach(li => li.classList.remove('active'));
        e.target.classList.add('active');
        
        // Update content
        const region = e.target.getAttribute('data-region');
        renderKG(region);
    });
});

// Initialize KG
renderKG('amygdala');

// Matrix Generation Logic
function generateMatrix(containerSelector, matrixData, colorScaleFn) {
    const container = document.querySelector(containerSelector);
    container.innerHTML = '';
    
    matrixData.forEach(row => {
        row.forEach(val => {
            const el = document.createElement('div');
            el.className = 'matrix-cell';
            
            // Format to 1 decimal place, omit 0.0 internal diagonal for cleanliness if needed, but let's just show it.
            el.innerText = val.toFixed(1);
            
            // Calculate color based on value
            el.style.backgroundColor = colorScaleFn(val);
            
            container.appendChild(el);
        });
    });
}

// Matrix Data representing Amygdala, PFC, Temporal, Cerebellum (just abstract mock data)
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
function scaleTypical(val) {
    const intensity = Math.floor(val * 255);
    return `rgba(255, 255, 255, ${val * 0.5})`;
}

function scaleAutistic(val) {
    const intensity = Math.floor(val * 255);
    return `rgba(255, 255, 255, ${val * 0.5})`;
}

function scaleDelta(val) {
    if (val === 0) return 'rgba(255,255,255,0.02)';
    if (val > 0) return `rgba(0, 229, 255, ${Math.abs(val) * 1.5})`; // Blue for hyper
    return `rgba(138, 43, 226, ${Math.abs(val) * 1.5})`; // Purple for hypo
}

// Render Matrices
generateMatrix('.typical', matrixTypical, scaleTypical);
generateMatrix('.autistic', matrixAutistic, scaleAutistic);
generateMatrix('.delta', matrixDelta, scaleDelta);


// ===================================
// Hero Canvas Node Network Animation
// ===================================
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let nodes = [];
const numNodes = 60; // Represents brain regions

function resize() {
    // Make canvas fill parental container
    const parent = canvas.parentElement;
    width = parent.clientWidth;
    height = parent.clientHeight;
    canvas.width = width;
    canvas.height = height;
}

window.addEventListener('resize', resize);
resize();

class Node {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 2 + 1;
        // 30% chance to be a key hub node
        this.isHub = Math.random() > 0.7;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.isHub ? '#00e5ff' : '#8A2BE2';
        ctx.fill();
        
        if (this.isHub) {
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#00e5ff';
        } else {
            ctx.shadowBlur = 0;
        }
    }
}

for (let i = 0; i < numNodes; i++) {
    nodes.push(new Node());
}

function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
        nodes[i].update();
        nodes[i].draw();

        for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 120) {
                ctx.beginPath();
                ctx.moveTo(nodes[i].x, nodes[i].y);
                ctx.lineTo(nodes[j].x, nodes[j].y);
                
                // Color based on connection type
                if (nodes[i].isHub && nodes[j].isHub) {
                    ctx.strokeStyle = `rgba(0, 229, 255, ${1 - dist/120})`; // Long range/strong
                    ctx.lineWidth = 1.5;
                } else {
                    ctx.strokeStyle = `rgba(138, 43, 226, ${(1 - dist/120) * 0.5})`; // Local/weaker
                    ctx.lineWidth = 0.5;
                }
                
                ctx.stroke();
            }
        }
    }
    
    // Add a pulsing connection simulation logic here to make it feel alive
    if(Math.random() > 0.95) {
        // randomly accelerate a node
        const r_node = nodes[Math.floor(Math.random() * nodes.length)];
        r_node.vx *= 1.5;
        r_node.vy *= 1.5;
    }
    
    for(let n of nodes) {
        // Dampen velocity over time if it gets too fast
        if(Math.abs(n.vx) > 1) n.vx *= 0.98;
        if(Math.abs(n.vy) > 1) n.vy *= 0.98;
    }

    requestAnimationFrame(animate);
}

animate();
