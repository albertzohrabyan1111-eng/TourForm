
const kojak = document.querySelector(`.kojak`)
const inp = document.querySelectorAll(`input`)
const inpPhone = document.querySelector(`input[name="phone"]`)
const textar = document.querySelector(`textarea`)
const icon = document.querySelectorAll(`.icon`)
const cellSimbvol = document.querySelector(`#cellSimbvol`)
kojak.onclick = function () {
    for (const a of inp) {
        const attr = a.getAttribute(`name`)
        textar.classList.remove("error")
        for (const c of icon) {
            c.classList.remove(`activ`)
        }
        a.classList.remove("error")
        if (!a.value) {
            alert(`* ov dashter petqen linen anpayman lracrac xndrum enq lracreq dasht`)
            return
        }
        if (attr === `firstName` || attr === `lastName`) {
            const reg = /^[A-Za-z]+$/.test(a.value)
            if (!reg) {
                a.classList.add("error")
                const elem = document.querySelector(`.icon[data-id="${attr}"]`).classList.add(`activ`)
                return
            }
        } else if (attr === `email`) {
            if (!a.value.includes(`@`)) {
                a.classList.add("error")
                const elem = document.querySelector(`.icon[data-id="${attr}"]`).classList.add(`activ`)
                return
            }
            const reg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z]{2,}\.[a-zA-Z]{2,}$/.test(a.value)
            if (!reg) {
                a.classList.add("error")
                const elem = document.querySelector(`.icon[data-id="${attr}"]`).classList.add(`activ`)
                return
            }
        } else if (attr === "phone") {
            const reg = /^\+374[0-9]{8}$/.test(a.value.trim())
            if (!reg) {
                a.classList.add("error")
                const elem = document.querySelector(`.icon[data-id="${attr}"]`).classList.add(`activ`)
                return
            }
        } else if (attr === "passport") {
            const reg = /^[A-Z]{2}[0-9]{6}$/.test(a.value.trim())
            if (!reg) {
                a.classList.add("error")
                const elem = document.querySelector(`.icon[data-id="${attr}"]`).classList.add(`activ`)
                return
            }
        }
    }
    if (!textar.value || textar.value.length < 10 || textar.value.length > 1000) {
        textar.classList.add(`error`)
        const elem = document.querySelector(`.icon[data-id="textarea"]`).classList.add(`activ`)
        return

    }
    const form = document.querySelector(`.root form`).reset()
    cellSimbvol.innerHTML = 0
}
inpPhone.addEventListener("input", function () {
    this.value = this.value.replace(/[^\d+]/g, "")
})
function textare() {
    const valueTexAre = textar.value
    const loweValue = valueTexAre.toLocaleLowerCase()
    const reg = loweValue.split("");
    cellSimbvol.innerHTML = reg.length
}

textar.addEventListener("input", textare)