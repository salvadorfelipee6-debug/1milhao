'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Camera, CameraOff, Download, Pause, Play, RotateCcw, Square } from 'lucide-react'
import styles from './tools.module.css'

export function Recorder({ text, active }: { text: string, active: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  const prompt = useRef<HTMLDivElement>(null)
  const stream = useRef<MediaStream | null>(null)
  const recorder = useRef<MediaRecorder | null>(null)
  const url = useRef('')
  const mounted = useRef(true)
  const [cameraOn, setCameraOn] = useState(false)
  const [busy, setBusy] = useState(false)
  const [recording, setRecording] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [reading, setReading] = useState(false)
  const [speed, setSpeed] = useState(24)
  const [fontSize, setFontSize] = useState(28)
  const [download, setDownload] = useState<{ url: string, extension: string } | null>(null)
  const [error, setError] = useState('')
  const cameraRequested = useRef(false)
  const stopCamera = useCallback(() => {
    cameraRequested.current = false
    if (recorder.current?.state === 'recording') recorder.current.stop()
    stream.current?.getTracks().forEach(track => track.stop())
    stream.current = null
    if (video.current) video.current.srcObject = null
    setCameraOn(false)
    setReading(false)
  }, [])

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      cameraRequested.current = false
      if (recorder.current?.state === 'recording') recorder.current.stop()
      stream.current?.getTracks().forEach(track => track.stop())
      if (url.current) URL.revokeObjectURL(url.current)
    }
  }, [])
  useEffect(() => { if (!active) stopCamera() }, [active, stopCamera])
  useEffect(() => {
    if (!reading || !active) return
    let frame = 0, previous = 0, position = prompt.current?.scrollTop ?? 0
    const advance = (time: number) => {
      const element = prompt.current
      if (!element) return
      if (previous) { position += Math.min(time - previous, 100) / 1000 * speed; element.scrollTop = position }
      previous = time
      if (element.scrollHeight > element.clientHeight && element.scrollTop >= element.scrollHeight - element.clientHeight - 1) { setReading(false); return }
      frame = requestAnimationFrame(advance)
    }
    frame = requestAnimationFrame(advance)
    return () => cancelAnimationFrame(frame)
  }, [reading, speed, active])
  useEffect(() => {
    if (!recording) return
    const started = Date.now()
    const timer = window.setInterval(() => {
      const seconds = Math.floor((Date.now() - started) / 1000)
      setElapsed(seconds)
      if (seconds >= 180 && recorder.current?.state === 'recording') recorder.current.stop()
    }, 250)
    return () => clearInterval(timer)
  }, [recording])

  async function enableCamera() {
    setError(''); setBusy(true); cameraRequested.current = true
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('unavailable')
      const media = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 1280 } }, audio: true })
      if (!mounted.current || !cameraRequested.current) { media.getTracks().forEach(track => track.stop()); return }
      stream.current = media
      if (video.current) { video.current.srcObject = media; await video.current.play() }
      setCameraOn(true)
    } catch (cause) {
      stream.current?.getTracks().forEach(track => track.stop()); stream.current = null
      if (mounted.current) setError(cause instanceof DOMException && cause.name === 'NotAllowedError' ? 'A câmera ou o microfone não foram liberados. Você pode permitir o acesso nas configurações do navegador ou usar só o texto para ensaiar.' : 'Não consegui abrir a câmera e o microfone. O leitor de texto continua disponível; você também pode gravar pelo aplicativo da sua rede.')
    } finally { if (mounted.current) setBusy(false) }
  }
  function startRecording() {
    setError('')
    if (!stream.current || typeof MediaRecorder === 'undefined') { setError('Este navegador não permite gravar aqui. Use o texto para ensaiar e grave pelo aplicativo da sua rede.'); return }
    try {
      const mimeType = ['video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find(type => MediaRecorder.isTypeSupported(type))
      const media = new MediaRecorder(stream.current, mimeType ? { mimeType } : undefined)
      const chunks: BlobPart[] = []
      media.ondataavailable = event => { if (event.data.size) chunks.push(event.data) }
      media.onstop = () => {
        if (!mounted.current) return
        const type = media.mimeType || mimeType || 'video/webm'
        const blob = new Blob(chunks, { type })
        setRecording(false); setReading(false)
        if (!blob.size) { setError('A gravação ficou vazia. Confira a câmera e tente novamente.'); return }
        if (url.current) URL.revokeObjectURL(url.current)
        url.current = URL.createObjectURL(blob)
        setDownload({ url: url.current, extension: type.includes('mp4') ? 'mp4' : 'webm' })
      }
      media.onerror = () => { if (mounted.current) { setError('A gravação foi interrompida. Confira o arquivo antes de tentar novamente.'); setRecording(false) } }
      recorder.current = media
      media.start(1000); setElapsed(0); setRecording(true)
      if (prompt.current) prompt.current.scrollTop = 0
      setReading(true)
    } catch { setError('Não consegui iniciar a gravação neste navegador. Você pode ensaiar aqui e gravar no aplicativo da sua rede.') }
  }
  return <div>
    <p className={styles.help}>O texto passa na tela para você ler enquanto fala. Se ligar a câmera, ele não aparece no vídeo gravado. A gravação fica só nesta aba: baixe o arquivo para guardar.</p>
    <div className={styles.recorderStage}>
      <video ref={video} className={cameraOn ? styles.cameraPreview : styles.cameraHidden} muted autoPlay playsInline aria-label="Prévia da câmera" />
      <div ref={prompt} className={styles.prompter} style={{ fontSize }} tabIndex={0} aria-label="Texto para ensaiar">{text.trim() || 'Monte seu roteiro ou escreva seu texto na etapa anterior. Depois, volte aqui para ensaiar e gravar.'}</div>
      <span className={styles.recordingState} role="status">{recording ? `Gravando · ${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, '0')}` : cameraOn ? 'Câmera ligada' : 'Modo ensaio'}</span>
    </div>
    <div className={styles.recordControls}>
      <button type="button" className={styles.primary} onClick={() => setReading(!reading)} disabled={!text.trim()}>{reading ? <Pause size={17} /> : <Play size={17} />}{reading ? 'Pausar leitura' : 'Começar leitura'}</button>
      <button type="button" className={styles.secondary} onClick={() => { setReading(false); if (prompt.current) prompt.current.scrollTop = 0 }}><RotateCcw size={17} />Voltar ao começo</button>
      {cameraOn ? <button type="button" className={styles.secondary} onClick={stopCamera}><CameraOff size={17} />Desligar câmera</button> : <button type="button" className={styles.secondary} onClick={enableCamera} disabled={busy}><Camera size={17} />{busy ? 'Abrindo câmera…' : 'Ligar câmera e microfone'}</button>}
      {cameraOn && <button type="button" className={recording ? styles.stopButton : styles.primary} onClick={() => recording ? recorder.current?.stop() : startRecording()}>{recording ? <Square size={17} /> : <Camera size={17} />}{recording ? 'Parar gravação' : 'Gravar vídeo'}</button>}
    </div>
    <div className={styles.twoFields}><label>Velocidade da leitura<input type="range" min={10} max={60} value={speed} onChange={e => setSpeed(Number(e.target.value))} /><small>{speed} · ajuste ao seu ritmo</small></label><label>Tamanho do texto<input type="range" min={20} max={48} step={2} value={fontSize} onChange={e => setFontSize(Number(e.target.value))} /><small>{fontSize} pixels</small></label></div>
    <p className={styles.fine}>Uma gravação pode ter até 3 minutos. Você liga a câmera e decide quando gravar. O arquivo não é enviado ao site nem publicado.</p>
    {error && <p className={styles.error} role="alert">{error}</p>}
    {download && <div className={styles.recordingDownload}><h3>Sua gravação está pronta.</h3><video src={download.url} controls playsInline preload="metadata" aria-label="Conferir gravação" /><a className={styles.primary} href={download.url} download={`meu-video-1m.${download.extension}`}><Download size={17} />Baixar meu vídeo</a><p className={styles.fine}>Confira o áudio e a imagem. Baixe antes de fechar esta aba ou fazer outra gravação.</p></div>}
  </div>
}
