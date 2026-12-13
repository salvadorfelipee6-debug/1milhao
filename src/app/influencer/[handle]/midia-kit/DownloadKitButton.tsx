'use client'
import { useState } from 'react'
import { Download } from 'lucide-react'

interface KitData { displayName: string, instagramHandle: string, niche: string, city: string | null, followers: string | null, bio: string | null, avatarUrl: string | null, colorHex: string, pixelCount: number, ranking: { position: number, total: number, nichePosition: number, nicheTotal: number } | null, socials: string[], whatsappUrl: string | null }

export function DownloadKitButton({ data }: { data: KitData }) {
  const [busy, setBusy] = useState(false), [error, setError] = useState('')
  async function download() {
    setBusy(true); setError('')
    try {
      await document.fonts.ready
      const canvas = document.createElement('canvas'); canvas.width = 1080; canvas.height = 3000
      const ctx = canvas.getContext('2d'); if (!ctx) throw new Error('Canvas indisponível')
      const family = getComputedStyle(document.documentElement).getPropertyValue('--font-inter') || 'sans-serif'
      ctx.fillStyle = '#f6f7fb'; ctx.fillRect(0, 0, 1080, 3000)
      let y = 100
      function text(value: string, size: number, weight: number, color: string) {
        ctx!.font = `${weight} ${size}px ${family}`; ctx!.fillStyle = color
        const words = value.split(/\s+/), lines: string[] = []; let line = ''
        for (const word of words) { if (ctx!.measureText(`${line} ${word}`).width > 880 && line) { lines.push(line); line = word } else line = line ? `${line} ${word}` : word }
        if (line) lines.push(line)
        for (const row of lines) { ctx!.fillText(row, 100, y, 880); y += size * 1.5 }
      }
      text('1M INFLUENCER · MÍDIA KIT', 23, 650, '#2544d8'); y += 45
      text(data.displayName, 54, 700, '#161b26'); text(`/${data.instagramHandle}`, 27, 500, '#586071'); y += 35
      text(`${data.niche}${data.city ? ` · ${data.city}` : ''}`, 28, 600, '#161b26'); y += 30
      if (data.bio) { text(data.bio, 27, 400, '#586071'); y += 30 }
      if (data.followers) { text(`${data.followers} seguidores informados pelo creator`, 25, 600, '#161b26'); y += 15 }
      if (data.socials.length) { text(`Presença: ${data.socials.join(' · ')}`, 25, 500, '#161b26'); y += 20 }
      if (data.pixelCount > 0) { text(`${data.pixelCount.toLocaleString('pt-BR')} pixels no mapa · compra única, sem renovação`, 24, 600, '#2544d8'); y += 25 }
      text('Portfólio, formatos e contato na página completa:', 23, 400, '#586071')
      const url = `${window.location.origin}/influencer/${encodeURIComponent(data.instagramHandle)}`
      text(url, 24, 600, '#2544d8'); y += 30
      text('Informações declaradas pelo creator. Audiência e métricas não verificadas automaticamente pela plataforma.', 21, 400, '#586071'); y += 30
      const output = document.createElement('canvas'); output.width = 1080; output.height = Math.ceil(y + 60); output.getContext('2d')!.drawImage(canvas, 0, 0)
      const blob = await new Promise<Blob | null>(resolve => output.toBlob(resolve, 'image/png')); if (!blob) throw new Error('Imagem indisponível')
      const href = URL.createObjectURL(blob), anchor = document.createElement('a'); anchor.href = href; anchor.download = `midia-kit-${data.instagramHandle}.png`; anchor.click(); setTimeout(() => URL.revokeObjectURL(href), 1000)
    } catch { setError('Não foi possível gerar a imagem. Tente salvar a versão em PDF.') } finally { setBusy(false) }
  }
  return <div><button type="button" onClick={download} disabled={busy} className="btn-secondary"><Download size={16} />{busy ? 'Gerando imagem…' : 'Baixar resumo em imagem'}</button>{error && <p role="alert" style={{ fontSize: 12, marginTop: 10, color: '#94382a' }}>{error}</p>}</div>
}
