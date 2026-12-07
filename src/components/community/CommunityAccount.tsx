'use client'
import { UserButton } from '@clerk/nextjs'
import { useEffect, useState } from 'react'
export function CommunityAccount() {
  const [mounted,setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return <div data-community-account-ready={mounted ? 'true' : 'false'} style={{width:32,height:32,flexShrink:0}}>{mounted && <UserButton afterSignOutUrl="/comunidade" />}</div>
}
