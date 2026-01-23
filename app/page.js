import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
    title: 'Suggi Thota By PRK Smile',
    description: 'Order fresh grocery and enjoy healthy life. Food delivery service & restaurant.',
};

export default function Home() {

    return (
        <>
            {/* Header */}
            <header className="fixed top-0 left-0 w-full z-50 bg-green-950/20 backdrop-blur-lg border-b border-white/10">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-24">
                        {/* Logo */}
                        <div className="flex items-center">
                            <Link href="/" className="group flex items-center">
                                <div className="bg-white p-2 rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110">
                                    <img src="/applogo.png" alt="PRKSmile Logo" className="h-14 w-auto object-contain" />
                                </div>
                                <span className="ml-3 text-white text-2xl font-black tracking-tighter uppercase drop-shadow-md hidden sm:block">
                                    Suggi <span className="text-green-400">Thota</span>
                                </span>
                            </Link>
                        </div>

                        {/* Navigation - Centered */}
                        <nav className="flex space-x-8">
                            <Link href="/" className="relative text-white text-lg font-medium hover:text-green-200 transition-all duration-300 group">
                                Home
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-200 transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                            <Link href="/about" className="relative text-white text-lg hover:text-red-200 transition-all duration-300 group">
                                About Us
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-200 transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                            <Link href="/contact" className="relative text-white text-lg hover:text-yellow-200 transition-all duration-300 group">
                                Contact
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-200 transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        </nav>

                        {/* Empty space for balance */}
                        <div className="flex items-center">
                            <div className="w-14"></div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
                <Image
                    src="/healthy-vegetables-old-dark-background.jpg"
                    alt="Background"
                    fill
                    className="object-cover object-center absolute inset-0 -z-10"
                    priority
                />
                {/* Animated Overlay for better readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 via-green-800/60 to-transparent animate-pulse"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div className="text-white slide-in-left">
                            <div className="inline-flex items-center bg-green-500/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-green-400/30">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></span>
                                <p className="text-green-200 font-semibold text-sm">🥬 Fresh From Farm to Table</p>
                            </div>
                            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight fade-in stagger-1">
                                Fresh <span className="text-green-400">Product</span><br />
                                Delivered Daily
                            </h1>
                            <p className="text-xl text-gray-200 mb-8 max-w-2xl fade-in stagger-2 leading-relaxed">
                                Experience the finest selection of organic fruits and vegetables, hand-picked from local farms.
                                Get premium quality produce delivered to your doorstep within hours. Taste the difference
                                that freshness makes in every bite.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 fade-in stagger-3">
                                <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-xl btn-shine">
                                    🛒 Shop Now
                                </button>
                                <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105">
                                    📱 Download App
                                </button>
                            </div>

                            {/* Trust Indicators */}
                            <div className="grid grid-cols-3 gap-6 mt-12 fade-in stagger-4">
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-green-400">100%</div>
                                    <div className="text-sm text-gray-300">Organic</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-green-400">24hr</div>
                                    <div className="text-sm text-gray-300">Delivery</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-green-400">50+</div>
                                    <div className="text-sm text-gray-300">Varieties</div>
                                </div>
                            </div>
                        </div>

                        {/* Right Content - Product Showcase */}
                        <div className="relative slide-in-right">
                            <div className="relative">
                                {/* Floating Products */}
                                <div className="absolute top-0 right-0 bg-white/95 backdrop-blur-sm rounded-2xl p-3 shadow-2xl transition-all duration-500 hover:scale-110 hover:rotate-3 card-hover float-animation" style={{ animationDelay: '0s' }}>
                                    <Image src="/close-up-dairy-products.jpg" alt="Fresh Fruits" width={180} height={140} className="w-32 h-28 object-cover rounded-lg" />
                                    {/* <div className="mt-2 text-center">
                                        <div className="text-xs font-semibold text-gray-800">Fresh Fruits</div>
                                        <div className="text-green-600 font-bold">₹199/kg</div>
                                    </div> */}
                                </div>

                                <div className="absolute top-32 left-0 bg-white/95 backdrop-blur-sm rounded-2xl p-3 shadow-2xl transition-all duration-500 hover:scale-110 hover:-rotate-3 card-hover float-animation" style={{ animationDelay: '0.5s' }}>
                                    <Image src="/healthy-vegetables-wooden-table.jpg" alt="Fresh Vegetables" width={180} height={140} className="w-32 h-28 object-cover rounded-lg" />
                                    {/* <div className="mt-2 text-center">
                                        <div className="text-xs font-semibold text-gray-800">Organic Veggies</div>
                                        <div className="text-green-600 font-bold">₹149/kg</div>
                                    </div> */}
                                </div>

                                <div className="absolute top-64 right-8 bg-white/95 backdrop-blur-sm rounded-2xl p-3 shadow-2xl transition-all duration-500 hover:scale-110 hover:rotate-2 card-hover float-animation" style={{ animationDelay: '1s' }}>
                                    <Image src="/top-view-tasty-fruits-arrangement.jpg" alt="Dairy Products" width={180} height={140} className="w-32 h-28 object-cover rounded-lg" />
                                    {/* <div className="mt-2 text-center">
                                        <div className="text-xs font-semibold text-gray-800">Dairy Fresh</div>
                                        <div className="text-green-600 font-bold">₹89/piece</div>
                                    </div> */}
                                </div>

                                {/* Central CTA Card */}
                                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-3xl p-8 shadow-2xl text-center text-white mt-40 transform hover:scale-105 transition-all duration-300">
                                    <div className="text-6xl mb-4">🥕</div>
                                    <h3 className="text-2xl font-bold mb-2">Special Offer!</h3>
                                    <p className="text-green-100 mb-4">Get 20% off on your first order</p>
                                    <div className="bg-white text-green-600 rounded-lg px-4 py-2 font-bold">
                                        Use Code: FRESH20
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Products Section
            <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">🌱 Featured Products</h2>
                        <p className="text-xl text-gray-600">Hand-picked fresh produce from local farms</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Product Cards */}
            {/* <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                            <div className="relative">
                                <Image src="/top-view-tasty-fruits-arrangement.jpg" alt="Fresh Fruits" width={300} height={200} className="w-full h-48 object-cover" />
                                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">-20%</div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Tropical Fruits Mix</h3>
                                <p className="text-gray-600 mb-4">Mango, Papaya, Pineapple & More</p>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-2xl font-bold text-green-600">₹159</span>
                                        <span className="text-sm text-gray-500 line-through ml-2">₹199</span>
                                    </div>
                                    <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                            <div className="relative">
                                <Image src="/healthy-vegetables-wooden-table.jpg" alt="Fresh Vegetables" width={300} height={200} className="w-full h-48 object-cover" />
                                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">Organic</div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Organic Vegetables</h3>
                                <p className="text-gray-600 mb-4">Carrots, Broccoli, Spinach & More</p>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-2xl font-bold text-green-600">₹129</span>
                                        <span className="text-sm text-gray-500">/kg</span>
                                    </div>
                                    <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                            <div className="relative">
                                <Image src="/close-up-dairy-products.jpg" alt="Dairy Products" width={300} height={200} className="w-full h-48 object-cover" />
                                <div className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold">Fresh</div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Farm Fresh Dairy</h3>
                                <p className="text-gray-600 mb-4">Milk, Cheese, Yogurt & Butter</p>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-2xl font-bold text-green-600">₹89</span>
                                        <span className="text-sm text-gray-500">/piece</span>
                                    </div>
                                    <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-white">
                            <div className="p-8 text-center">
                                <div className="text-6xl mb-4">🥦</div>
                                <h3 className="text-2xl font-bold mb-4">Weekly Special</h3>
                                <p className="text-green-100 mb-6">Get 30% off on all organic vegetables this week!</p>
                                <div className="bg-white text-green-600 rounded-lg px-4 py-2 font-bold text-lg mb-4">
                                    VEGGIE30
                                </div>
                                <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
                                    Shop Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section> */}

            {/* Bottom Section */}
            <section className="bg-gradient-to-br from-green-600 to-emerald-700 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        {/* Happy Customers Section */}
                        <h3 className="text-4xl font-bold text-white mb-6">🥕 Our Happy Customers</h3>
                        <div className="flex items-center justify-center space-x-2 mb-6 slide-in-up stagger-1">
                            <div className="flex -space-x-2">
                                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full border-3 border-white hover-lift flex items-center justify-center text-white font-bold">A</div>
                                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full border-3 border-white hover-lift stagger-1 flex items-center justify-center text-white font-bold">B</div>
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full border-3 border-white hover-lift stagger-2 flex items-center justify-center text-white font-bold">C</div>
                                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full border-3 border-white hover-lift stagger-3 flex items-center justify-center text-white font-bold">D</div>
                            </div>
                            <span className="text-white ml-4 text-xl font-bold fade-in stagger-4">+25k Happy Families</span>
                        </div>
                        <div className="flex items-center justify-center slide-in-up stagger-2">
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-8 h-8 fill-current hover-glow" viewBox="0 0 20 20">
                                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                    </svg>
                                ))}
                            </div>
                            <span className="ml-3 text-white text-xl font-semibold">4.8</span>
                            <span className="ml-2 text-green-200">(25k+ Reviews)</span>
                        </div>
                    </div>

                    {/* Service Features */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center text-white hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                            <div className="text-5xl mb-4">🚚</div>
                            <h4 className="text-2xl font-bold mb-3">Same Day Delivery</h4>
                            <p className="text-green-100">Order before 12 PM and get your fresh produce delivered the same day</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center text-white hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                            <div className="text-5xl mb-4">🌿</div>
                            <h4 className="text-2xl font-bold mb-3">100% Organic</h4>
                            <p className="text-green-100">All our products are certified organic and sourced from trusted local farms</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center text-white hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                            <div className="text-5xl mb-4">💰</div>
                            <h4 className="text-2xl font-bold mb-3">Best Prices</h4>
                            <p className="text-green-100">Farm-fresh prices with daily deals and special offers on all products</p>
                        </div>
                    </div>

                    {/* Download App Section */}
                    <div className="text-center bg-white rounded-3xl p-12 shadow-2xl">
                        <h3 className="text-4xl font-bold text-gray-900 mb-4">📱 Download the PRK Smile App</h3>
                        <p className="text-xl text-gray-600 mb-8">Get fresh fruits and vegetables delivered to your doorstep with our mobile app</p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                            <a
                                href="https://play.google.com/store/apps/details?id=com.prksmile"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 shadow-lg btn-shine scale-in"
                            >
                                <svg className="w-8 h-8 mr-3" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M3,20.5V3.5L20,12L3,20.5z" />
                                    <path d="M3,3.5L3,20.5L8,12L3,3.5z" opacity="0.3" />
                                    <path d="M3,20.5L8,12L3,3.5" fill="none" stroke="white" strokeWidth="0.5" />
                                </svg>
                                <div className="text-left">
                                    <div className="text-xs font-medium">GET IT ON</div>
                                    <div className="text-lg font-bold">Google Play</div>
                                </div>
                            </a>


                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <div className="flex items-center justify-center text-gray-600 card-hover stagger-1">
                                <span className="text-2xl mr-3">🍎</span>
                                <span className="font-medium">Fresh Fruits Daily</span>
                            </div>
                            <div className="flex items-center justify-center text-gray-600 card-hover stagger-2">
                                <span className="text-2xl mr-3">🥬</span>
                                <span className="font-medium">Organic Vegetables</span>
                            </div>
                            <div className="flex items-center justify-center text-gray-600 card-hover stagger-3">
                                <span className="text-2xl mr-3">🥛</span>
                                <span className="font-medium">Dairy Products</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
