export default function Footer() {
    return (
        <footer className="bg-black py-12 border-t border-white/10">
            <div className="container mx-auto px-4 flex flex-col items-center">
                <h2 className="text-3xl font-bold tracking-tighter text-white mb-6">
                    KALAM <span className="text-neon">AHFC</span>
                </h2>
                <div className="flex gap-8 mb-8 text-sm text-gray-400 uppercase tracking-widest">
                    <a href="#" className="hover:text-neon transition-colors">Instagram</a>
                    <a href="#" className="hover:text-neon transition-colors">Twitter</a>
                    <a href="#" className="hover:text-neon transition-colors">YouTube</a>
                </div>
                <p className="text-zinc-600 text-xs text-center max-w-md">
                    © 2026 KALAM Athletic Health and Fitness Center. All rights reserved.
                    <br />Designed for those who refuse mediocrity.
                </p>
            </div>
        </footer>
    );
}
