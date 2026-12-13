import { buscarArtes } from "../firebase/artes"
import { buscarApoiadores, buscarArtistas } from "../firebase/apoiadores"

function escapeHtml(value: string): string {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;")
}

function renderCard(avatar: string, nome: string, descricao: string): string {
    return `<div class="card firebase-card">
        <img src="${escapeHtml(avatar)}" alt="${escapeHtml(nome)}">
        <div class="card-content">
            <h2>${escapeHtml(nome)}</h2>
            <p>${escapeHtml(descricao)}</p>
        </div>
    </div>`
}

export async function atualizarApoiadores(selector: string): Promise<void> {
    const container = document.querySelector<HTMLElement>(selector)
    if (!container) return

    container.replaceChildren()
    try {
        const apoiadores = await buscarApoiadores()
        container.innerHTML = apoiadores
            .map((apoiador) => renderCard(apoiador.avatar, apoiador.nome, apoiador.descrição))
            .join("")
    } finally {
        container.hidden = false
    }
}

export async function atualizarArtistas(selector: string): Promise<void> {
    const container = document.querySelector<HTMLElement>(selector)
    if (!container) return

    container.replaceChildren()
    try {
        const artistas = await buscarArtistas()
        container.innerHTML = artistas
            .map((artista) => renderCard(artista.avatar, artista.nome, artista.descrição))
            .join("")
    } finally {
        container.hidden = false
    }
}

export async function atualizarArtes(selector: string): Promise<void> {
    const container = document.querySelector<HTMLElement>(selector)
    if (!container) return

    container.replaceChildren()
    try {
        const artes = await buscarArtes()
        container.innerHTML = artes
            .map((arte) => `<div class="card firebase-art-card">
                <img src="${escapeHtml(arte.url)}" alt="${escapeHtml(arte.nome)}" data-modal-image>
                <div class="overlay">
                    <h4>${escapeHtml(arte.nome)}</h4>
                    <p>${escapeHtml(arte.autor)}</p>
                </div>
            </div>`)
            .join("")
    } finally {
        container.hidden = false
    }
}