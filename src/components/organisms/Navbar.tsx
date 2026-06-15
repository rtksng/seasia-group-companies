// components/Navbar.jsx
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 h-20 w-full border-b border-[#F2F2F2] bg-white backdrop-blur-md">
            <section className="container mx-auto flex h-full items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center">
                    <Image
                        src="/SiteLogo.svg"
                        alt="SEASIA Logo"
                        width={180}
                        height={56}
                        className="h-11 w-auto"
                        priority
                    />
                </Link>

                {/* Navigation Actions */}
                <div className="flex items-center gap-3">


                    <Link
                        href="https://www.moogle.in"
                        className="group inline-flex py-2.5 rounded-full border border-teal-600 px-6 text-md font-bold text-[#49A2A8] transition-all duration-300 "
                    >
                        MoogleGCC

                    </Link>

                    <Link
                        href="/partners"
                        className="group inline-flex py-2.5 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-400 px-6 text-md font-bold text-white transition-all duration-300 hover:shadow-lg"
                    >
                        Partners
                        <ArrowUpRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </Link>
                </div>
            </section>
        </nav>
    );
}