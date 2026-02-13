console.log("%c🌧 Rain%c https://github.com/rainto0322", "background:#c4a7e7;color:#111;padding:8px;", "padding:5px;color:#c4a7e7;background:#111;")

window.nota = {
    // Get eltment by id
    $: (id) => document.getElementById(id),
    // Create element with class
    cr: (tag, class_name = "") => {
        const item = document.createElement(tag)
        if (class_name) item.className = class_name
        return item
    },
    // Convert time
    ct: (t) => {
        const d = new Date(t);
        const f = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${f(d.getMonth() + 1)}-${f(d.getDate())} ${f(d.getHours())}:${f(d.getMinutes())}`;
    },
    // Append child
    ad: (a, b) => a.appendChild(b)
}

let progressInterval = null

document.addEventListener("progress:start", () => {
    let progressWidth = 10
    const progressBar = document.createElement("div")
    progressBar.className = "progress"
    document.body.prepend(progressBar)

    progressInterval = setInterval(() => {
        const randomStep = parseInt(7 * Math.random())
        progressWidth += randomStep + 3
        if (progressWidth > 95) progressWidth = 95
        progressBar.style.opacity = progressWidth / 100
        progressBar.style.width = `${progressWidth}%`
    }, 500)
})

document.addEventListener("progress:end", () => {
    clearInterval(progressInterval)
    const progressBar = document.querySelector(".progress")

    if (progressBar) {
        progressBar.style.width = "100%"
        setTimeout(() => {
            progressBar.parentElement.removeChild(progressBar)
        }, 500)
    }
})

const triggerEvent = function (eventName) {
    document.documentElement.dispatchEvent(new CustomEvent(eventName, {
        bubbles: true,
        cancelable: true
    }))
}