export default function PoweredByBadge() {
    return (
        <div className="powered-by-badge">
            <div className="badge-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white">
                    <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" fill="currentColor"/>
                    <circle cx="6" cy="18" r="1.5" fill="currentColor"/>
                    <path d="M18 6L19 4L21 5L20 7L18 6Z" fill="currentColor"/>
                </svg>
            </div>
            <span className="badge-text">Powered by <span className="badge-brand">aaravGPT</span></span>
        </div>
    );
}
