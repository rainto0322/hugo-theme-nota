/**
 * @name        pjax.js
 * @description A simple pjax plugin use fetch api.
 * @author      rainto0322
 * @license     MIT
 * @created     2026-02-02
**/

class Pjax {
    static defaultOptions = {
        timeout: 3000,
        contain: "main",
        before: () => { },
        after: () => { },
    }

    constructor(options = {}) {
        if (typeof window !== 'object' || !window) return;
        if (typeof history.pushState !== 'function') return;

        this.lastPathname = {}

        this.options = { ...Pjax.defaultOptions, ...options }
        this.container = document.querySelector(this.options.contain)

        this.handleClick = this.handleClick.bind(this)
        this.handlePopstate = this.handlePopstate.bind(this)
        document.addEventListener('click', this.handleClick)
        window.addEventListener('popstate', this.handlePopstate)
    }

    handleClick(event) {
        const anchor = event.target.closest && event.target.closest('a')
        if (!anchor) return;

        // Ignore modified clicks.
        if (event.button !== 0) return;
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

        // Ignore links intended to affet other tabs or windows.
        if (anchor.target === '_blank' || anchor.target === '_top') return;

        // Ignore links with the data-no-pjax attribute.
        if (anchor.hasAttribute('no-pjax')) return;

        // Add browser history, store current page scrollbar height
        history.replaceState({ scroll: window.scrollY }, "", location.href)
        history.pushState({}, "", anchor.href)

        // Ignore anchor link
        if (anchor.pathname === location.pathname && anchor.hash) {
            this.lastPathname = new URL(location.href)
            return;
        }

        // Load clicked link.
        event.preventDefault()
        this.lastPathname = new URL(location.href)

        this.loadPage(anchor.href)
    }

    handlePopstate(event) {
        if ((location.hash || this.lastPathname.hash) &&
            location.pathname === this.lastPathname.pathname) return

        this.lastPathname = new URL(location.href)
        const { scroll } = event.state ?? {}
        this.loadPage(location.href, scroll)
    }


    async loadPage(url, scroll = 0) {
        try {
            const { timeout, contain, before, after } = this.options
            // Function before pjax starts
            before()

            const controller = new AbortController()
            const timer = setTimeout(() => controller.abort(), timeout)
            const resp = await fetch(url, { signal: controller.signal })
            clearTimeout(timer)


            // Parse the response and extract the target container.
            const html = await resp.text()
            const parsed = new DOMParser().parseFromString(html, 'text/html')
            const newContent = parsed.querySelector(contain)
            if (!newContent) {
                console.error('PJAX: target container not found in response')
                return
            }

            // Rendering content
            this.container.innerHTML = newContent.innerHTML
            const newTitle = parsed.querySelector('title')
            if (newTitle) document.title = newTitle.innerText
            // Execute scripts: handle external src and inline scripts
            const scripts = newContent.querySelectorAll('script')
            scripts.forEach(s => {
                const script = document.createElement('script')
                if (s.src) {
                    script.src = s.src
                    script.async = false
                } else {
                    script.textContent = s.textContent
                }
                document.body.appendChild(script)
                document.body.removeChild(script)
            })

            if (url.hash) {
                // Hash found: try to scroll to it.
                const target = document.querySelector(decodeURIComponent(url.hash));
                if (target instanceof HTMLElement) {
                    target.scrollIntoView();
                    offsetScroll();
                }
            } else {
                setTimeout(() => {
                    window.scrollTo({ top: scroll, behavior: "auto" })
                }, 10)
            }

            // Function after pjax completion
            after()
        } catch (error) {
            // Error catching
            window.location.replace("/404.html")
            if (error.name === 'AbortError') console.error(`Request timeout ${timeout} ms: ${url}`)
            else console.error(error.message || error)
        }
    }
}