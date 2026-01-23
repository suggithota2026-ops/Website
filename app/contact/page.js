'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        hotelName: '',
        contactNumber: '',
        address: '',
        pinCode: '',
        city: '',
        message: '',
        email: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validateForm = () => {
        console.log('🔍 Validating form...');
        const newErrors = {};

        // Hotel Name validation (required)
        if (!formData.hotelName.trim()) {
            newErrors.hotelName = 'Hotel name is required';
            console.log('❌ Hotel name missing');
        } else if (formData.hotelName.trim().length < 2) {
            newErrors.hotelName = 'Hotel name must be at least 2 characters';
            console.log('❌ Hotel name too short');
        }

        // Contact Number validation (required)
        if (!formData.contactNumber.trim()) {
            newErrors.contactNumber = 'Contact number is required';
            console.log('❌ Contact number missing');
        } else if (!/^[\d\s\-\+\(\)]+$/.test(formData.contactNumber)) {
            newErrors.contactNumber = 'Please enter a valid contact number';
            console.log('❌ Invalid contact number format');
        }

        // Email validation (required)
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
            console.log('❌ Email missing');
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
            console.log('❌ Invalid email format');
        }

        // Address validation (required)
        if (!formData.address.trim()) {
            newErrors.address = 'Address is required';
            console.log('❌ Address missing');
        } else if (formData.address.trim().length < 5) {
            newErrors.address = 'Address must be at least 5 characters';
            console.log('❌ Address too short');
        }

        // Pincode validation (required)
        if (!formData.pinCode.trim()) {
            newErrors.pinCode = 'PIN code is required';
            console.log('❌ PIN code missing');
        } else if (!/^\d{6}$/.test(formData.pinCode)) {
            newErrors.pinCode = 'Please enter a valid 6-digit PIN code';
            console.log('❌ Invalid PIN code format');
        }

        // City validation (required)
        if (!formData.city.trim()) {
            newErrors.city = 'City is required';
            console.log('❌ City missing');
        } else if (formData.city.trim().length < 2) {
            newErrors.city = 'City must be at least 2 characters';
            console.log('❌ City name too short');
        }

        // Message validation (required)
        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
            console.log('❌ Message missing');
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
            console.log('❌ Message too short');
        }

        setErrors(newErrors);
        const isValid = Object.keys(newErrors).length === 0;
        console.log('📋 Validation errors:', newErrors);
        console.log(isValid ? '✅ Form validation passed' : '❌ Form validation failed');
        return isValid;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: undefined
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('🎯 Form submit button clicked!');
        console.log('📋 Current form data:', formData);

        if (!validateForm()) {
            console.log('❌ Form validation failed');
            return;
        }

        console.log('✅ Form validation passed');
        setIsSubmitting(true);

        try {
            console.log('🚀 Starting form submission...');
            console.log('📝 Form data being sent:', formData);

            const response = await fetch('https://prk-smile-backend.onrender.com/api/contact/send-message', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            console.log('📡 Response status:', response.status);
            console.log('📡 Response headers:', response.headers);

            const data = await response.json();
            console.log('📥 Response data:', data);

            if (response.ok) {
                // Show success message
                setIsSubmitted(true);
                console.log('✅ Form submitted successfully:', data);

                // Optional: Show success toast instead of alert
                // You can replace this with a toast notification library
                setTimeout(() => {
                    alert('✅ Message sent successfully! We will get back to you soon.');
                }, 100);
            } else {
                // Show error message
                console.error('❌ Form submission failed:', data);
                alert(`❌ Failed to send message: ${data.message || 'Please try again.'}`);
            }
        } catch (error) {
            console.error('🌐 Network error:', error);
            console.error('🌐 Error details:', {
                message: error.message,
                stack: error.stack
            });
            alert('🌐 Network error. Please check your connection and try again.');
        } finally {
            console.log('🏁 Form submission completed');
            setIsSubmitting(false);
        }
    };

    if (isSubmitted) {
        return (
            <>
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
                <section className="relative h-[500px] flex items-center pt-24 overflow-hidden">
                    <Image
                        src="/healthy-vegetables-old-dark-background.jpg"
                        alt="Contact Background"
                        fill
                        className="object-cover object-center absolute inset-0 -z-10"
                        priority
                    />
                    {/* Overlay for readability */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80"></div>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="text-center text-white">
                            <p className="text-green-300 font-semibold mb-4 animate-bounce">Thank You!</p>
                            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                                Message Received
                            </h1>
                            <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
                                Thank you for contacting PRK Smile. We have received your message and will get back to you within 24-48 hours.
                            </p>
                            <div className="flex justify-center">
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105"
                                >
                                    Send Another Message
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </>
        );
    }

    return (
        <>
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
            {/* Hero Section */}
            <section className="relative h-[500px] flex items-center pt-24 overflow-hidden">
                <Image
                    src="/healthy-vegetables-old-dark-background.jpg"
                    alt="Contact Background"
                    fill
                    className="object-cover object-center absolute inset-0 -z-10"
                    priority
                />
                {/* Overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center text-white slide-in-left">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight fade-in stagger-1">
                            Contact PRK Smile
                        </h1>
                        <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8 fade-in stagger-2">
                            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                        </p>

                        {/* Email ID Section */}
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 max-w-md mx-auto fade-in stagger-3">
                            <p className="text-green-300 text-sm font-medium mb-2">Email Us Directly</p>
                            <a
                                href="mailto:prksmilegroups2020@gmail.com"
                                className="text-white text-xl md:text-2xl font-bold hover:text-green-200 transition-colors duration-200 break-words"
                            >
                                prksmilegroups2020@gmail.com
                            </a>
                            <p className="text-gray-300 text-sm mt-2">
                                Quick response guaranteed within 24 hours
                            </p>
                        </div>
                    </div>
                </div>
            </section>


            {/* Contact Form Section */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-2xl shadow-xl p-8 scale-in slide-in-up">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Hotel Name */}
                            <div className="fade-in stagger-1">
                                <label htmlFor="hotelName" className="block text-sm font-medium text-gray-700 mb-2">
                                    Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="hotelName"
                                    name="hotelName"
                                    value={formData.hotelName}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 ${errors.hotelName ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    placeholder="Enter your name"
                                />
                                {errors.hotelName && (
                                    <p className="mt-1 text-sm text-red-600">{errors.hotelName}</p>
                                )}
                            </div>

                            {/* Contact Number */}
                            <div className="fade-in stagger-2">
                                <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700 mb-2">
                                    Contact Number <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="tel"
                                    id="contactNumber"
                                    name="contactNumber"
                                    value={formData.contactNumber}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 ${errors.contactNumber ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    placeholder="Enter contact number"
                                />
                                {errors.contactNumber && (
                                    <p className="mt-1 text-sm text-red-600">{errors.contactNumber}</p>
                                )}
                            </div>

                            {/* Email */}
                            <div className="fade-in stagger-4">
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                    Email <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 ${errors.email ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    placeholder="Enter your email address"
                                />
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                                )}
                            </div>

                            {/* Address */}
                            <div className="fade-in">
                                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                                    Address <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="address"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 ${errors.address ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    placeholder="Enter your address"
                                />
                                {errors.address && (
                                    <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                                )}
                            </div>

                            {/* Pincode */}
                            <div className="fade-in">
                                <label htmlFor="pinCode" className="block text-sm font-medium text-gray-700 mb-2">
                                    PIN Code <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="pinCode"
                                    name="pinCode"
                                    value={formData.pinCode}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 ${errors.pinCode ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    placeholder="Enter your PIN code"
                                    maxLength={6}
                                />
                                {errors.pinCode && (
                                    <p className="mt-1 text-sm text-red-600">{errors.pinCode}</p>
                                )}
                            </div>

                            {/* City */}
                            <div className="fade-in">
                                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                                    City <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="city"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 ${errors.city ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    placeholder="Enter your city name"
                                />
                                {errors.city && (
                                    <p className="mt-1 text-sm text-red-600">{errors.city}</p>
                                )}
                            </div>

                            {/* Message */}
                            <div className="fade-in">
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                    Message <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows={6}
                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 resize-none ${errors.message ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    placeholder="Tell us how we can help you..."
                                />
                                {errors.message && (
                                    <p className="mt-1 text-sm text-red-600">{errors.message}</p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <div className="fade-in">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 px-6 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed btn-shine"
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
            {/* Contact Information */}
            <section className="py-24 bg-gray-50 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-64 h-64 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16 slide-in-up">
                        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Official Contact Details</h2>
                        <div className="w-24 h-1.5 bg-green-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto italic">
                            "Connecting farmers to your doorstep with integrity and professional care."
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Address Card */}
                        <div className="group bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 scale-in stagger-1 border-b-4 border-green-500">
                            <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-green-600 group-hover:text-white transition-all duration-300 transform group-hover:rotate-12">
                                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-wider">Our Address</h3>
                            <div className="text-gray-600 space-y-1 font-medium leading-relaxed">
                                <p className="text-green-700 font-bold mb-2">PRK SMILE ID GREENS</p>
                                <p>Site No.954, 5th Cross Road,</p>
                                <p>Vijayabank Layout,</p>
                                <p>Bilekahalli Village,</p>
                                <p>Begur Hobli, Bilekahalli,</p>
                                <p>Bengaluru, Karnataka - 560076</p>
                            </div>
                        </div>

                        {/* Contact Numbers Card */}
                        <div className="group bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 scale-in stagger-2 border-b-4 border-yellow-400">
                            <div className="w-14 h-14 bg-yellow-50 text-yellow-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-yellow-400 group-hover:text-white transition-all duration-300 transform group-hover:rotate-12">
                                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-wider">Call Us</h3>
                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Main Line</p>
                                    <a href="tel:8884672766" className="text-gray-700 hover:text-green-600 font-black text-xl transition-colors block">8884672766</a>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Backup</p>
                                    <a href="tel:9606670144" className="text-gray-700 hover:text-green-600 font-black text-xl transition-colors block">9606670144</a>
                                </div>
                                <div className="mt-4 pt-4 border-t border-gray-100">
                                    <p className="text-xs text-red-500 uppercase font-bold mb-1">Customer Care</p>
                                    <a href="tel:9606670144" className="text-yellow-600 font-bold block">9606670144</a>
                                </div>
                            </div>
                        </div>

                        {/* Email Card */}
                        <div className="group bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 scale-in stagger-3 border-b-4 border-red-500">
                            <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-red-600 group-hover:text-white transition-all duration-300 transform group-hover:rotate-12">
                                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-wider">Email Us</h3>
                            <div className="space-y-2">
                                <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mb-1">Official Support</p>
                                <a href="mailto:prksmilegroups2020@gmail.com" className="text-gray-700 hover:text-green-600 font-bold text-sm md:text-base transition-colors break-words lg:max-w-full">
                                    prksmilegroups2020@gmail.com
                                </a>
                                <div className="mt-6 p-4 bg-green-50 rounded-2xl">
                                    <p className="text-xs text-green-700 leading-relaxed italic">
                                        "Reach out for bulk orders, feedback, or any query. We respond within 24 hours."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Website Card */}
                        <div className="group bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 scale-in stagger-4 border-b-4 border-blue-500">
                            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 transform group-hover:rotate-12">
                                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9h18"></path>
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-wider">Online Presence</h3>
                            <div className="space-y-2">
                                <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mb-1">Our Website</p>
                                <Link href="/" className="text-blue-600 hover:text-blue-800 font-black text-lg transition-all border-b-2 border-blue-100 pb-1">
                                    www.suggithota.com
                                </Link>
                                <p className="text-gray-400 text-xs mt-4">Browse our fresh catalog and order online today!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
