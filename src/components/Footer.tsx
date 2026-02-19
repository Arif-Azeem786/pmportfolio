import { Github, Linkedin, Mail, Youtube } from "lucide-react";

const socialLinks = [
    { icon: Github, href: "https://github.com/Arif-Azeem786", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/arif-azeem-7282782a3/", label: "LinkedIn" },
    { icon: Mail, href: "mailto:arifazeem053@gmail.com", label: "Email" },
    { icon: Youtube, href: "#", label: "YouTube" },
];

export function Footer() {
    return (
        <footer className="w-full py-8 mt-auto border-t border-white/10 bg-black/50 backdrop-blur-sm">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-400">
                    © {new Date().getFullYear()} Arif Azeem. Building with curiosity.
                </p>
                <div className="flex items-center gap-6">
                    {socialLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors hover:scale-110"
                            aria-label={link.label}
                        >
                            <link.icon size={20} />
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
}
