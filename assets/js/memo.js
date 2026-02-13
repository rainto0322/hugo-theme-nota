(async () => {
    const { $, ct, cr, ad } = window.nota
    const cont = $("m-cont")
    const more = $("m-more")
    if (!cont || !more) return
    const loading = `<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="24px" height="30px" fill="#333"><rect x="0" y="0" width="4" height="15"><animate attributeName="opacity" values="1;.2;1" begin="0s" dur="0.6s" repeatCount="indefinite"></animate></rect><rect x="10" y="0" width="4" height="15"><animate attributeName="opacity" values="1;.2;1" begin="0.2s" dur="0.6s" repeatCount="indefinite"></animate></rect><rect x="20" y="0" width="4" height="15"><animate attributeName="opacity" values="1;.2;1" begin="0.4s" dur="0.6s" repeatCount="indefinite"></animate></rect></svg>`

    let current = 0, size = 8

    const convert = (data) => {
        const box = document.createDocumentFragment();
        for (const i of data) {
            let { text, img, date } = i
            const item = cr('div', 'm-item fade_in')
            const cont = cr('div', 'm-body')
            const time = cr('time', 'm-date')
            const view_box = cr('ul', `view-box grid-${img.length}`)
            time.innerText = ct(date)

            // markdown conversion
            const parser = new DOMParser();
            const content = parser.parseFromString(text.replace(/\n/g, "<br>"), "text/html").body.innerHTML
            cont.innerHTML = content

            for (const img_path of img) {
                const img_item = cr('li')
                const image = cr('img')
                image.src = `https://raw.gitcode.com/rainto/Album/raw/main/daily/${img_path}.png`
                view_box.setAttribute('view-image', true)

                ad(img_item, image)
                ad(view_box, img_item)
            }

            if (img.length > 0) item.appendChild(view_box)
            item.appendChild(cont)
            item.appendChild(time)
            box.appendChild(item)
        }
        return box
    }

    const get_data = async () => {
        more.innerHTML = loading
        const { ok, data, count } = await fetch(`https://api.rainto.top/memo/li/${current}/${size}`).then(e => e.json())
        if (!ok) {
            $('memo').innerHTML = "Unable connect to nota."
            return
        }

        const max = Math.ceil(count / size)

        if (current < max) {
            const list_dom = convert(data)
            cont.appendChild(list_dom)

            if (!window.view) {
                ViewImage.init();
                window.view = true;
            }

            const loadMoreButton = cr('div');
            loadMoreButton.textContent = 'ʕ•ᴥ•ʔ 點擊查看更多.';
            loadMoreButton.onclick = () => {
                more.innerHTML = loading
                loadMore()
            }
            more.innerHTML = ''
            more.appendChild(loadMoreButton);
        } else {
            more.innerHTML = "(›´ω`‹ ) 真的一滴都不剩了..."
        }
    }


    function loadMore() {
        current++
        get_data()
    }

    get_data()

})()