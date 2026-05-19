import { useCallback, useEffect, useRef, useState } from 'react'
import type { Post } from '../types/feed'
import { createPlaceholderBatch, initialPosts } from '../data/mockPosts'
import { PostComposer } from './PostComposer'
import { PostCard } from './PostCard'

function PostSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200/80 bg-white/70 p-5 dark:border-slate-800 dark:bg-slate-900/60">
      <div className="flex gap-3">
        <div className="size-12 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-40 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-3 w-24 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-3 w-[92%] rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-3 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="mt-4 h-48 rounded-xl bg-slate-200 dark:bg-slate-800" />
    </div>
  )
}

export function SocialFeed() {
  const [posts, setPosts] = useState<Post[]>(initialPosts)
  const [loadingMore, setLoadingMore] = useState(false)
  const sentinelRef = useRef<HTMLDivElement | null>(null)
  const loadingLockRef = useRef(false)

  const handleCreate = useCallback((post: Post) => {
    setPosts((prev) => [post, ...prev])
  }, [])

  const handleUpdate = useCallback((id: string, patch: Partial<Post>) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  }, [])

  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return

    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.some((e) => e.isIntersecting)
        if (!hit || loadingLockRef.current) return

        loadingLockRef.current = true
        setLoadingMore(true)
        window.setTimeout(() => {
          setPosts((prev) => {
            const batch = createPlaceholderBatch(prev.length, 3)
            return [...prev, ...batch]
          })
          setLoadingMore(false)
          loadingLockRef.current = false
        }, 900)
      },
      { root: null, rootMargin: '240px 0px', threshold: 0.01 },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className="min-h-svh bg-linear-to-b from-violet-50/80 via-white to-fuchsia-50/40 pb-16 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950">
      <div className="mx-auto max-w-xl px-4 pt-10 sm:px-6">
        <header className="mb-8 text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Feed
          </p>
          <h1 className="mt-1 bg-linear-to-r from-violet-700 to-fuchsia-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
            Stay in the loop
          </h1>
          <p className="mt-2 max-w-lg text-sm text-slate-600 dark:text-slate-400">
            Compose a post, react with likes, open comment threads, and scroll — the sentinel below simulates infinite loading.
          </p>
        </header>

        <div className="space-y-5">
          <PostComposer onCreate={handleCreate} />

          <div className="space-y-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} onUpdate={handleUpdate} />
            ))}
          </div>

          <div ref={sentinelRef} className="h-1 w-full" aria-hidden />

          {loadingMore ? (
            <div className="space-y-4 pt-2">
              <PostSkeleton />
              <PostSkeleton />
            </div>
          ) : (
            <p className="py-6 text-center text-xs text-slate-400 dark:text-slate-500">
              Scroll near the bottom to load more placeholder posts.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
