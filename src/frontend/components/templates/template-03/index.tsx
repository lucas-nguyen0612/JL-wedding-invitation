'use client'

import { useEffect, useRef, useState, useMemo } from 'react'
import './style.css'
import { eventData as baseEventData } from './event-data'
import { bodyHtml as baseBodyHtml } from './content'
import { mergeEventData, processHtml } from './utils'

export interface Template03Props {
    data?: {
        groom_name?: string
        bride_name?: string
        wedding_date?: string
        location?: string
        groom_parents?: { father: string; mother: string }
        bride_parents?: { father: string; mother: string }
        events?: Array<{
            title: string
            time: string
            date: string
            location: string
            map_url?: string
        }>
        gallery_images?: string[]
        bank_info?: Array<{
            bank_name: string
            account_number: string
            account_name: string
            qr_code?: string
        }>
    }
}

export default function Template03({ data }: Template03Props) {
    console.log('Template 03: Component rendering...');
    const [isPlaying, setIsPlaying] = useState(false)
    const [started, setStarted] = useState(false)
    const audioRef = useRef<HTMLAudioElement>(null)
    const scrollIntervalRef = useRef<any>(null)
    const autoScrollRef = useRef(false)

    // Memoize the merged data and processed HTML
    const eventData = useMemo(() => mergeEventData(baseEventData, data), [data])
    const bodyHtml = useMemo(() => processHtml(baseBodyHtml, data), [data])

    // Load necessary assets and initialize globals
    useEffect(() => {
        if (typeof window !== 'undefined') {
            // Set Globals
            (window as any).event_data = eventData;
            (window as any).page_language = 'default';
            (window as any).page_currency = 'VND';
            (window as any).__user_interacted = false;
            (window as any).gtracks = [];
            (window as any).gga = "";
            (window as any).ggt = "";
            (window as any).ggads = "";
            (window as any).pageViewConverID = "webcake.bowshofegp";
            (window as any).viewContentConverID = "webcake.vu6g8ujh5k";

            // Load CSS
            const links = [
                { id: 'animate-css', href: '/templates/template-03/assets/animate.css' },
                { id: 'iconfont-css', href: '/templates/template-03/assets/iconfont.css' }
            ]
            links.forEach(l => {
                if (!document.getElementById(l.id)) {
                    const link = document.createElement('link')
                    link.id = l.id
                    link.rel = 'stylesheet'
                    link.href = l.href
                    document.head.appendChild(link)
                }
            })

            // Load Scripts Sequentially
            const scripts = [
                { id: 'jquery-js', src: 'https://code.jquery.com/jquery-3.6.0.min.js' },
                { id: 'fingerprint-js', src: 'https://a.pancake.vn/js/fingerprint.js' },
                { id: 'main-js', src: '/templates/template-03/assets/main.js' }
            ]

            const loadScripts = async () => {
                console.log('Template 03: Starting script loading...');
                for (const s of scripts) {
                    if (!document.getElementById(s.id)) {
                        console.log(`Template 03: Loading script ${s.id} from ${s.src}`);
                        await new Promise((resolve) => {
                            const script = document.createElement('script')
                            script.id = s.id
                            script.src = s.src
                            script.async = false
                            script.onload = () => {
                                console.log(`Template 03: Script ${s.id} loaded successfully`);
                                resolve(true);
                            };
                            script.onerror = (e) => {
                                console.error(`Template 03: Failed to load script ${s.id}`, e);
                                resolve(false);
                            };
                            document.head.appendChild(script) // Try head instead of body
                        })
                    } else {
                        console.log(`Template 03: Script ${s.id} already exists`);
                    }
                }
                console.log('Template 03: All scripts processed. Triggering load event.');
                window.dispatchEvent(new Event('load'))
            }
            loadScripts()

            // Lazy Load Logic
            let lazyElements: HTMLElement[] = []
            const handleLazyLoad = () => {
                const e = new WeakMap()
                lazyElements.forEach((t) => {
                    const a = window.scrollY || window.pageYOffset || 0
                    const l = window.innerHeight || document.documentElement.clientHeight || 0
                    const r = t.getBoundingClientRect()
                    if (!r.top && !r.left && !r.right && !r.bottom) return
                    const s = (r.y || r.top) + a
                    if (!(s >= a + 2 * l || s + t.offsetHeight <= a)) {
                        e.set(t, 1)
                        if (t.classList.contains('lazy')) t.classList.remove('lazy')
                        const dataSrc = t.getAttribute('data-src')
                        if (dataSrc) {
                            if (t instanceof HTMLImageElement) {
                                (t as HTMLImageElement).src = dataSrc
                            } else {
                                t.style.backgroundImage = `url(${dataSrc})`
                            }
                            t.removeAttribute('data-src')
                        }
                    }
                })
                lazyElements = lazyElements.filter((t) => !e.get(t))
                if (lazyElements.length === 0) {
                    window.removeEventListener('scroll', handleLazyLoad)
                }
            }

            const timer = setTimeout(() => {
                const elements = document.querySelectorAll('.lazy, [data-src]')
                lazyElements = Array.from(elements) as HTMLElement[]
                window.addEventListener('scroll', handleLazyLoad, { passive: true })
                handleLazyLoad()
            }, 500) // Longer delay to ensure scripts are ready

            return () => {
                clearTimeout(timer)
                window.removeEventListener('scroll', handleLazyLoad)
            }
        }
    }, [eventData])

    // Setup event listeners for UI interaction
    useEffect(() => {
        const triggerImage = document.getElementById('w-qcs0jvth')
        const toggleGif = document.getElementById('w-yzroa1rv')

        const startEverything = () => {
            if (started) return
            setStarted(true)

            if (audioRef.current && audioRef.current.paused) {
                audioRef.current.currentTime = 10
                audioRef.current.volume = 0.65
                audioRef.current.play().then(() => setIsPlaying(true)).catch(e => console.log('Audio play blocked:', e))
            }

            autoScrollRef.current = true
            scrollIntervalRef.current = setInterval(() => {
                if (autoScrollRef.current) {
                    window.scrollBy({ top: 1, behavior: 'auto' })
                }
            }, 30)
        }

        const stopScroll = () => {
            autoScrollRef.current = false
            if (scrollIntervalRef.current) {
                clearInterval(scrollIntervalRef.current)
                scrollIntervalRef.current = null
            }
        }

        const toggleMusic = (e: Event) => {
            e.preventDefault()
            e.stopPropagation()
            if (audioRef.current) {
                if (isPlaying) {
                    audioRef.current.pause()
                    setIsPlaying(false)
                } else {
                    audioRef.current.volume = 0.65
                    audioRef.current.play().then(() => setIsPlaying(true)).catch(e => console.log('Audio play blocked:', e))
                }
            }
        }

        if (triggerImage) {
            triggerImage.addEventListener('click', startEverything)
            triggerImage.addEventListener('touchstart', startEverything)
        }
        if (toggleGif) {
            toggleGif.addEventListener('click', toggleMusic)
            toggleGif.addEventListener('touchstart', toggleMusic)
        }
        document.addEventListener('wheel', stopScroll)
        document.addEventListener('touchmove', stopScroll)

        const handleInteraction = () => {
            (window as any).__user_interacted = true
            document.removeEventListener('mousedown', handleInteraction)
            document.removeEventListener('touchstart', handleInteraction)
        }
        document.addEventListener('mousedown', handleInteraction)
        document.addEventListener('touchstart', handleInteraction)

        const windowHeight = () => {
            document.documentElement.style.setProperty('--viewport-height', `${window.innerHeight}px`)
        }
        window.addEventListener('resize', windowHeight)
        windowHeight()

        return () => {
            if (triggerImage) {
                triggerImage.removeEventListener('click', startEverything)
                triggerImage.removeEventListener('touchstart', startEverything)
            }
            if (toggleGif) {
                toggleGif.removeEventListener('click', toggleMusic)
                toggleGif.removeEventListener('touchstart', toggleMusic)
            }
            document.removeEventListener('wheel', stopScroll)
            document.removeEventListener('touchmove', stopScroll)
            document.removeEventListener('mousedown', handleInteraction)
            document.removeEventListener('touchstart', handleInteraction)
            window.removeEventListener('resize', windowHeight)
            stopScroll()
        }
    }, [started, isPlaying])

    // URL Param animation logic
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const animate = new URLSearchParams(window.location.search).get('animate')
            if (animate === 'false') {
                document.querySelector('.pageview')?.classList.add('no-animate')
            }
        }
    }, [])

    return (
        <div className="template-container">
            {/* Background Music */}
            <audio ref={audioRef} id="bgMusic" loop>
                <source src="/templates/template-03/assets/audio/Le_Duong.mp3" type="audio/mpeg" />
            </audio>

            {/* Main Content */}
            <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
        </div>
    )
}
