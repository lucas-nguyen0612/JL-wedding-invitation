import React from 'react'

interface TemplateProps {
    data: any
}

export default function BaseTemplate({ data }: TemplateProps) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
            <h1 className="text-4xl font-serif mb-4">{data?.page_title || 'Wedding Celebration'}</h1>
            <p className="text-xl mb-8">This is a preview of your selected template.</p>
            <div className="max-w-md w-full aspect-[9/16] bg-stone-100 rounded-xl shadow-inner flex items-center justify-center border-2 border-dashed border-stone-300">
                <span className="text-stone-400 italic">Pre-built design elements will appear here</span>
            </div>
        </div>
    )
}
