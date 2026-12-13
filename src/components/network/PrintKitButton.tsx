'use client'
import { Printer } from 'lucide-react'
export function PrintKitButton() { return <button type="button" className="btn-primary" onClick={() => window.print()}><Printer size={16} />Imprimir / salvar em PDF</button> }
