'use client';
import { X } from 'lucide-react'
import Link from 'next/link';
import React, { useState } from 'react'


export default function SideBar({ sidebarOpen, setSidebarOpen }) {
    const categories = [
        { name: 'Pain Relief', icon: '💊', count: 45 },
        { name: 'Vitamins & Supplements', icon: '🧴', count: 120 },
        { name: 'Cold & Flu', icon: '🤧', count: 38 },
        { name: 'First Aid', icon: '🩹', count: 52 },
        { name: 'Personal Care', icon: '🧼', count: 89 },
        { name: 'Baby Care', icon: '👶', count: 67 },
        { name: 'Diabetes Care', icon: '💉', count: 34 },
        { name: 'Heart Health', icon: '❤️', count: 28 },
        { name: 'Digestive Health', icon: '🧼', count: 41 },
        { name: 'Eye Care', icon: '👁️', count: 25 }
    ];
    return (
        <div>
            <aside
                className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                    } lg:translate-x-0 fixed lg:relative inset-y-0 left-0 bg-white lg:bg-transparent z-40 w-64 lg:w-80 overflow-y-auto transition-transform duration-300 lg:transition-none pt-44 md:pt-28 lg:pt-0`}
            >
                <div className="bg-white rounded-lg shadow-md p-4 lg:sticky lg:top-24">
                    <div className="flex items-center justify-between mb-4 lg:hidden">
                        <h2 className="text-xl font-bold text-gray-800">Categories</h2>
                        <button onClick={() => setSidebarOpen(false)}>
                            <X size={24} />
                        </button>
                    </div>
                    <h2 className="hidden lg:block text-xl font-bold text-gray-800 mb-4">Categories</h2>
                    <div className="space-y-2">
                        {categories.map((category, index) => (
                            <Link
                                key={index} category={category}
                                href={`/Category/${category.name.toLowerCase()
                                            .replace(/&/g, 'and')
                                            .replace(/[^a-z0-9]+/g, '-')
                                            .replace(/(^-|-$)/g, '')}`}
                                className="w-full cursor-pointer flex items-center justify-between p-3 hover:bg-teal-50 rounded-lg transition-colors group"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">{category.icon}</span>
                                    <span className="text-gray-700 group-hover:text-teal-600 text-sm">
                                        {category.name}
                                    </span>
                                </div>
                                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                    {category.count}
                                </span>
                            </Link>
                        ))}
                    </div>

                </div>
            </aside>

            {/* Overlay for mobile sidebar */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-opacity-50 z-30 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    )
}
