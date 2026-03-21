"use client";

import { useEffect, useRef } from 'react';

export default function HeroSection() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = 0;
        let height = 0;
        const nodes: any[] = [];
        const numNodes = 60;
        let animationFrameId: number;

        const resize = () => {
            const parent = canvas.parentElement;
            if (parent) {
                width = parent.clientWidth;
                height = parent.clientHeight;
                canvas.width = width;
                canvas.height = height;
            }
        };

        window.addEventListener('resize', resize);
        resize();

        class Node {
            x: number;
            y: number;
            vx: number;
            vy: number;
            radius: number;
            isHub: boolean;

            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.radius = Math.random() * 2 + 1;
                this.isHub = Math.random() > 0.7;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                if(!ctx) return;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.isHub ? '#00e5ff' : '#8A2BE2';
                ctx.fill();
                
                // Performance optimization: shadowBlur causes severe lag in requestAnimationFrame loops
                // if (this.isHub) {
                //     ctx.shadowBlur = 10;
                //     ctx.shadowColor = '#00e5ff';
                // } else {
                //     ctx.shadowBlur = 0;
                // }
            }
        }

        for (let i = 0; i < numNodes; i++) {
            nodes.push(new Node());
        }

        const animate = () => {
            if(!ctx) return;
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
                            ctx.strokeStyle = `rgba(0, 229, 255, ${1 - dist/120})`;
                            ctx.lineWidth = 1.5;
                        } else {
                            ctx.strokeStyle = `rgba(138, 43, 226, ${(1 - dist/120) * 0.5})`;
                            ctx.lineWidth = 0.5;
                        }
                        
                        ctx.stroke();
                    }
                }
            }
            
            // Pulsing logic
            if(Math.random() > 0.95) {
                const r_node = nodes[Math.floor(Math.random() * nodes.length)];
                r_node.vx *= 1.5;
                r_node.vy *= 1.5;
            }
            
            for(let n of nodes) {
                if(Math.abs(n.vx) > 1) n.vx *= 0.98;
                if(Math.abs(n.vy) > 1) n.vy *= 0.98;
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <header className="hero">
            <div className="hero-content">
                <div className="badge">Computational Neuroscience + AI</div>
                <h1>
                    Simulating the <br/><span className="text-gradient">Autistic Brain</span>
                </h1>
                <p>
                    We build models that capture how brain connectivity differs in autism, bridging the gap between neuroscience and artificial neural networks.
                </p>
                <div className="hero-actions">
                    <a href="#knowledge-graph" className="btn btn-primary">Explore Knowledge Graph</a>
                    <a href="#vision" className="btn btn-secondary">Read The Vision</a>
                </div>
            </div>
            
            <div className="hero-visual">
                <canvas ref={canvasRef} id="hero-canvas" />
                
                <div className="glass-panel stats-panel">
                    <div className="stat-row">
                        <span>Local Connectivity</span>
                        <span className="text-neon-blue">↑ Hyper</span>
                    </div>
                    <div className="stat-row">
                        <span>Long-range</span>
                        <span className="text-neon-purple">↓ Hypo</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
