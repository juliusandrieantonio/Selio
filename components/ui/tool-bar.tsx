"use client"

import { Button } from "@/components/ui/button"
import { MoonIcon, SunIcon } from "lucide-react"
import { useState } from "react"
import Link from 'next/link'
import Image from 'next/image'


export default function ToolBar() {
    const [mode, setMode] = useState('light')

    function handleModeChange() {
        setMode(mode === 'light' ? 'dark' : 'light');
        document.documentElement.classList.toggle("dark", mode === 'light');
        localStorage.setItem("theme", mode ? "dark" : "light");
    }

    return (
        <div className="px-24 py-4 flex justify-between border-b border-b-gray-100">
            <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
                <Image src="/logo.svg" alt="" width={26} height={26} />
                Selio
            </Link>
            <div className="flex gap-8">
                <ul className="flex items-center gap-8 text-sm text-gray-600">
                    <li><Link href="/tools">Tools</Link></li>
                    <li><Link href="/document-security">Document Security</Link></li>
                    <li><Link href="/how-it-works">How it Works</Link></li>
                    <li><Link href="/about">About</Link></li>
                </ul>
                <Button size="icon-xs" aria-label="Submit" variant="outline" className="cursor-pointer" onClick={handleModeChange}>
                    {mode !== 'light' ? <SunIcon/> : <MoonIcon/>}
                </Button>
                
            </div>
        </div>
    )
}