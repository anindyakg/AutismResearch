export default function ContactSection() {
    return (
        <section id="contact" className="section text-center">
            <div className="section-header">
                <h2>Get in Touch</h2>
                <p>
                    Interested in collaborating, accessing our datasets, or learning more about our computational models? 
                    Reach out to our research team directly.
                </p>
                
                <div className="mt-8 glass-panel inline-block p-8 border border-[rgba(255,255,255,0.08)]">
                    <h3 className="text-xl mb-4 font-semibold text-[#f0f0f0]">Contact Email</h3>
                    <a 
                        href="mailto:contact@autismresearch.ai" 
                        className="text-2xl font-bold text-gradient hover:opacity-80 transition-opacity"
                    >
                        contact@autismresearch.ai
                    </a>
                </div>
            </div>
        </section>
    );
}
