'use client'
import { useEffect, useState } from 'react'
export function CommunitySelect({name,defaultValue='',required=false,children}: {name:string,defaultValue?:string,required?:boolean,children:React.ReactNode}) {
  const [value,setValue] = useState(defaultValue)
  useEffect(() => setValue(defaultValue), [defaultValue])
  return <select name={name} value={value} onChange={e=>setValue(e.target.value)} required={required}>{children}</select>
}
