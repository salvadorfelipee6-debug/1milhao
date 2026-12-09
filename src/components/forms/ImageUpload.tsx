'use client'

import { ImagePlus } from 'lucide-react'

import { useState, useRef } from 'react'

export function ImageUpload({
  value, onChange, onUploadingChange,
}: { value: string; onChange: (url: string) => void; onUploadingChange?: (uploading: boolean) => void }) {
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleFile(file: File) {
    if (!file.type.startsWith('image/')) return
    setUploading(true)
    onUploadingChange?.(true)
    setError('')
    try {
      const fd = new FormData()
      fd.append('file', file)
      const res  = await fetch('/api/upload', { method: 'POST', body: fd })
      const data = await res.json()
      if (data.url) {
        onChange(data.url)
      } else {
        setError(data.error ?? 'Erro ao enviar imagem.')
      }
    } catch {
      setError('Erro de conexão ao enviar imagem.')
    } finally {
      setUploading(false)
      onUploadingChange?.(false)
    }
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault(); setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-muted">
        Foto / Logo do bloco
      </label>

      {value ? (
        <div className="relative overflow-hidden rounded-xl border border-line">
          <img src={value} alt="preview" className="h-24 w-full object-cover" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-xs text-muted hover:text-ink"
          >
            trocar
          </button>
        </div>
      ) : (
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border py-5 text-center transition-all ${
            dragging
              ? 'border-cobalt/50 bg-cobalt/5'
              : 'border-dashed border-line hover:border-line'
          }`}
        >
          {uploading ? (
            <p className="text-xs text-muted">Enviando...</p>
          ) : (
            <>
              <span className="text-2xl"><ImagePlus size={28} aria-hidden="true" /></span>
              <p className="text-xs font-semibold text-muted">
                Arraste ou clique para enviar
              </p>
              <p className="text-xs text-muted">JPG, PNG, WebP · máx 2MB</p>
            </>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
      />

      {error && <p className="mt-1.5 text-[11px] text-red-700">{error}</p>}

      {/* Fallback URL */}
      {!value && (
        <div className="mt-2">
          <input
            type="url"
            placeholder="Ou cole uma URL de imagem..."
            className="input-field text-xs"
            value={imageUrl}
            onChange={e => setImageUrl(e.target.value)}
          />
          <button type="button" className="mt-2 text-xs text-ink underline" onClick={() => {
            try { if (new URL(imageUrl).protocol !== 'https:') throw new Error(); onChange(imageUrl); setError('') }
            catch { setError('Informe uma URL de imagem HTTPS válida.') }
          }}>Usar URL da imagem</button>
        </div>
      )}
    </div>
  )
}
