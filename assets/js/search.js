(async () => {
    const { $, cr, ad } = window.nota
    const list = await (async () => {
        return await fetch("/index.json").then(e => e.json())
    })()
    // Get input and focus
    const input = $('s-txt')
    const result = $('s-res')

    if (!list || !input) return

    input.focus()
    input.addEventListener('input', (e) => {
        result.innerHTML = ''
        const keys = e.target.value.trim().split(/[\s,\，\/]+/)
        if (!keys[0]) return

        // Create a container to store the results
        const box = document.createDocumentFragment()

        list.forEach(i => {
            const { title, content, link } = i;

            let indexTitle = -1, indexContent = -1
            for (const key of keys) {
                indexTitle = title.indexOf(key)
                indexContent = content.indexOf(key)

                // No matching results
                if (indexTitle < 0 && indexContent < 0) {
                    return
                }

                // Highlight keywords and
                const reg = new RegExp(`(${key})`, 'gi')
                const highLight = '<span class="s-key">$1</span>'

                const matchTitle = title.replace(reg, highLight)
                const matchContent = (content.substring(
                    indexContent - 10,
                    indexContent + 50
                )).replace(reg, highLight)

                const item = cr("a", "s-item")
                const item_title = cr("span", "s-title")
                const item_content = cr("span", "s-cont")

                item.href = link
                item_title.innerHTML = matchTitle
                item_content.innerHTML = matchContent + "..."
                ad(item, item_title)
                ad(item, item_content)
                ad(box, item)
            }
        })
        ad(result, box)
    })

    let select_number = 0
    window.addEventListener("keydown", e => {
        const len = result.childNodes.length
        const { code } = e
        if (code === "ArrowDown") {
            select_number < len ? select_number++ : select_number = 1
            result.childNodes[select_number - 1].focus()
        }

        if (code === "ArrowUp") {
            select_number > 1 ? select_number-- : select_number = len
            result.childNodes[select_number - 1].focus()
        }

        if (code === "Escape") {
            input.focus()
        }
    })
})()