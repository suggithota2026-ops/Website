import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
    title: 'About Us | Suggi Thota By PRK Smile',
    description: 'Learn about SUGGI THOTA (PRK Smile) - Bengaluru\'s trusted vegetable supplier founded by Mr. Ishwar Gowda. Freshness, quality, and reliability since 2020.',
};

export default function AboutPage() {
    return (
        <div className="bg-white min-h-screen">
            {/* Header */}
            <header className="fixed top-0 left-0 w-full z-50 bg-green-950/20 backdrop-blur-lg border-b border-white/10">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-24">
                        {/* Logo */}
                        <div className="flex items-center">
                            <Link href="/" className="group flex items-center">
                                <div className="bg-white p-2 rounded-full shadow-xl transition-transform duration-300 group-hover:scale-110">
                                    <img src="/applogo.png" alt="PRKSmile Logo" className="h-14 w-auto object-contain" />
                                </div>
                                <span className="ml-3 text-white text-2xl font-black tracking-tighter uppercase drop-shadow-md hidden sm:block">
                                    Suggi <span className="text-green-400">Thota</span>
                                </span>
                            </Link>
                        </div>

                        {/* Navigation - Centered */}
                        <nav className="flex space-x-10">
                            <Link href="/" className="relative text-white text-lg font-medium hover:text-green-300 transition-all duration-300 group">
                                Home
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-300 transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                            <Link href="/about" className="relative text-white text-lg font-medium hover:text-red-300 transition-all duration-300 group">
                                About Us
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-300 transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                            <Link href="/contact" className="relative text-white text-lg font-medium hover:text-yellow-300 transition-all duration-300 group">
                                Contact
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        </nav>

                        {/* Empty space for balance */}
                        <div className="flex items-center">
                            <div className="w-16"></div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative min-h-[70vh] flex items-center pt-24 overflow-hidden">
                <Image
                    src="/healthy-vegetables-wooden-table.jpg"
                    alt="About Suggi Thota"
                    fill
                    className="object-cover object-center absolute inset-0 -z-10"
                    priority
                />
                {/* Overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="text-left text-white slide-in-left">
                        <p className="text-green-400 font-bold tracking-widest uppercase mb-4 animate-pulse">Established 2020</p>
                        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight fade-in stagger-1">
                            Our Story
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mb-8 fade-in stagger-2 font-light leading-relaxed">
                            Delivering freshness, quality, and reliability from farm to your doorstep across Bengaluru.
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Story Intro */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="slide-in-left">
                            <div className="inline-block px-4 py-1 rounded-full bg-green-50 text-green-600 font-semibold text-sm mb-6 border border-green-100 uppercase tracking-wider">A Unit Of PRK Smile</div>
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                                PRK Smile (Suggi Thota)
                            </h2>
                            <div className="space-y-6 text-lg text-gray-600">
                                <p className="fade-in stagger-1">
                                    PRK Smile (Suggi Thota) is a Bengaluru-based vegetable sourcing and supply company committed to delivering freshness, quality, and reliability. Founded in 2020 by <span className="text-green-600 font-semibold italic">Mr. Ishwar Gowda</span>, PRK Smile has grown steadily over the past 5 years, earning a strong reputation as a trusted partner.
                                </p>
                                <p className="fade-in stagger-2 border-l-4 border-green-500 pl-6 italic bg-gray-50 py-4 rounded-r-xl">
                                    "We are thrilled to introduce <span className="text-green-700 font-bold">Suggi Thota</span>—our new online vegetable ordering platform, bringing the freshest produce directly to your fingertips."
                                </p>
                                <p className="fade-in stagger-3">
                                    With deep roots in the Indian agricultural ecosystem, Mr. Ishwar Gowda brings extensive knowledge of the vegetable market, including seasonal trends, pricing dynamics, and quality standards.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="bg-gradient-to-br from-green-500 to-yellow-400 rounded-3xl p-1 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                <div className="bg-white rounded-[1.4rem] p-10 text-center">
                                    <div className="w-24 h-24 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-8 transform -rotate-6">
                                        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                        </svg>
                                    </div>
                                    <h3 className="text-6xl font-black text-gray-900 mb-2">5+</h3>
                                    <p className="text-xl font-bold text-green-600 uppercase tracking-widest">Years of Excellence</p>
                                    <div className="mt-8 pt-8 border-t border-gray-100 grid grid-cols-2 gap-4">
                                        <div>
                                            <div className="text-2xl font-bold text-gray-900">100%</div>
                                            <div className="text-gray-500 text-sm">Freshness</div>
                                        </div>
                                        <div>
                                            <div className="text-2xl font-bold text-gray-900">Direct</div>
                                            <div className="text-gray-500 text-sm">From Farm</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Decorative element */}
                            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
                            <div className="absolute -top-6 -left-6 w-32 h-32 bg-green-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Market Expertise */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="order-2 lg:order-1 scale-in">
                            <img src="/healthy-vegetables-old-dark-background.jpg" alt="Suggi Thota Fresh Produce" className="rounded-3xl shadow-2xl h-[500px] w-full object-cover" />
                        </div>
                        <div className="order-1 lg:order-2 slide-in-right">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 leading-tight">
                                Deep Market Expertise & Sourcing
                            </h2>
                            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                Our hands-on experience and strong relationships with farmers and wholesale markets enable <span className="font-bold text-green-600 uppercase">Suggi Thota</span> to source the best-quality vegetables directly from farms and trusted mandis.
                            </p>
                            <div className="space-y-4">
                                {[
                                    'Specializing in both Wholesale and Retail supply',
                                    'Meeting daily demands of Commercial Kitchens & Households',
                                    'Efficient supply chain with Timely Deliveries',
                                    'Preferred supplier for Restaurants, PGs, Hostels & Catering businesses'
                                ].map((item, index) => (
                                    <div key={index} className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                                        <div className="bg-green-500 rounded-full p-1">
                                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                        </div>
                                        <span className="text-gray-700 font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-green-900 skew-y-3 transform origin-right"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        {/* Vision */}
                        <div className="bg-white/10 backdrop-blur-lg p-12 rounded-[2rem] border border-white/20 slide-in-up stagger-1 text-white">
                            <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center mb-8 pulse-animation">
                                <svg className="w-8 h-8 text-green-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                </svg>
                            </div>
                            <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
                            <p className="text-lg text-green-50 leading-relaxed font-light">
                                To become Bengaluru’s most trusted vegetable sourcing and supply partner, recognized for freshness, ethical sourcing, and service excellence—connecting farmers to customers through a reliable and transparent supply chain.
                            </p>
                        </div>

                        {/* Mission */}
                        <div className="bg-white/10 backdrop-blur-lg p-12 rounded-[2rem] border border-white/20 slide-in-up stagger-2 text-white">
                            <div className="w-16 h-16 bg-green-400 rounded-2xl flex items-center justify-center mb-8 pulse-animation">
                                <svg className="w-8 h-8 text-green-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                </svg>
                            </div>
                            <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
                            <ul className="space-y-4 text-green-50">
                                {[
                                    'Deliver fresh, high-quality vegetables sourced directly from farmers.',
                                    'Support restaurants, PGs, and retailers with consistent supply.',
                                    'Maintain fair pricing for both farmers and customers.',
                                    'Uphold hygiene and quality control at every stage.',
                                    'Build long-term partnerships through trust and integrity.'
                                ].map((point, idx) => (
                                    <li key={idx} className="flex items-start space-x-3">
                                        <span className="text-yellow-400 mt-1.5">•</span>
                                        <span className="text-lg font-light leading-snug">{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20 slide-in-up">
                        <div className="inline-block px-4 py-1 rounded-full bg-red-50 text-red-600 font-semibold text-sm mb-4 border border-red-100 uppercase tracking-widest">Why Choose Us</div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                            Beyond Supply—We Deliver <span className="text-green-600 italic">Trust</span>
                        </h2>
                        <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed">
                            With over 5 years of proven excellence, we understand the critical role fresh produce plays in your business and daily operations.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {[
                            { title: 'Deep Market Expertise', desc: 'Backed by in-depth knowledge of market trends, seasonal availability, and sourcing practices.', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
                            { title: 'Farm-to-Customer Freshness', desc: 'Direct sourcing minimizes handling time and preserves freshness, quality, and nutritional value.', icon: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z' },
                            { title: 'Reliable Partner', desc: 'Preferred supplier for restaurants & PGs, known for consistent quality and bulk capability.', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
                            { title: 'Wholesale & Retail', desc: 'Flexible sourcing and distribution model tailored to both commercial and household needs.', icon: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z' },
                            { title: 'Quality & Hygiene', desc: 'Every batch is inspected to meet strict standards, ensuring only market-grade vegetables reach you.', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
                            { title: 'Transparent Pricing', desc: 'Fair, competitive pricing without compromising quality—benefiting both farmers and customers.', icon: 'M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z' }
                        ].map((item, idx) => (
                            <div key={idx} className="group p-8 bg-white rounded-3xl border border-gray-100 hover:border-green-200 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path>
                                    </svg>
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h4>
                                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Founder's Message */}
            <section className="py-24 bg-gray-900 overflow-hidden relative">
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-green-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl"></div>
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Founder’s Message</h2>
                        <div className="w-24 h-1 bg-green-500 mx-auto"></div>
                    </div>
                    <div className="bg-white/5 border border-white/10 backdrop-blur-sm p-10 md:p-16 rounded-[3rem] relative">
                        <svg className="absolute top-8 left-8 w-16 h-16 text-white/5" fill="currentColor" viewBox="0 0 32 32">
                            <path d="M10 8c-4.418 0-8 3.582-8 8s3.582 8 8 8c1.105 0 2-.895 2-2s-.895-2-2-2c-2.209 0-4-1.791-4-4s1.791-4 4-4c1.105 0 2-.895 2-2s-.895-2-2-2zM24 8c-4.418 0-8 3.582-8 8s3.582 8 8 8c1.105 0 2-.895 2-2s-.895-2-2-2c-2.209 0-4-1.791-4-4s1.791-4 4-4c1.105 0 2-.895 2-2s-.895-2-2-2z"></path>
                        </svg>
                        <div className="space-y-6 text-xl text-gray-300 italic leading-relaxed font-light">
                            <p>
                                "PRK SMILE (Suggi Thota) was founded in 2020 with a simple yet powerful vision—to deliver fresh, reliable, and fairly sourced vegetables to businesses and households across Bengaluru."
                            </p>
                            <p>
                                "Having spent years closely observing the Indian vegetable market, I developed a deep understanding of sourcing practices and seasonality. This knowledge has helped us build strong relationships with farmers, enabling us to maintain consistency and freshness."
                            </p>
                            <p>
                                "As we continue to grow, our focus remains unchanged—to strengthen the farm-to-customer supply chain, support our farmer partners, and provide dependable service to our customers every day."
                            </p>
                        </div>
                        <div className="mt-12 flex items-center justify-center space-x-6">
                            <div className="text-right">
                                <div className="text-2xl font-bold text-white">Ishwar Gowda</div>
                                <div className="text-green-400 font-medium">Founder & CEO, PRK Smile</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20 slide-in-up">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Meet Our Team</h2>
                        <p className="text-xl text-gray-500 max-w-2xl mx-auto">The dedicated professionals driving our mission forward.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                        {[
                            { name: 'Ishwar Gowda', role: 'Founder & CEO, Finance Head', color: 'green' },
                            { name: 'Dik Bahadur Pradhan', role: 'Co-Founder & Operations Head', color: 'yellow' },
                            { name: 'Shrinivas Gowda', role: 'Managing Partner, Purchase Head', color: 'red' },
                            { name: 'Shalini Gowda', role: 'Managing Partner, Sales Head', color: 'blue' }
                        ].map((member, idx) => (
                            <div key={idx} className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                                <div className={`h-2 bg-${member.color}-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
                                <div className="p-8 text-center">
                                    <div className="w-24 h-24 bg-gray-100 rounded-2xl mx-auto mb-6 flex items-center justify-center overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                                        <div className="text-3xl font-bold text-gray-300">{member.name.split(' ').map(n => n[0]).join('')}</div>
                                    </div>
                                    <h4 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h4>
                                    <p className="text-green-600 font-medium text-sm border-t border-gray-100 pt-4 mt-4">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-green-600">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to experience farm-fresh quality?</h2>
                    <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                        <Link href="/contact" className="bg-white text-green-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 hover:text-green-900 transition-all duration-300 transform hover:scale-105 shadow-xl">
                            Contact Us Now
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
