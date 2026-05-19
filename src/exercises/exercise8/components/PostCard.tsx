import { useMemo, useState } from 'react'
import type { Post } from '../types/feed'
import { CommentThread } from './CommentThread'

function formatTime(iso: string) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return ''
  }
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M12 21s-7-4.35-9.6-8.4C-.3 9.35 1.35 5.5 5.1 5.5c1.95 0 3.75 1.05 4.65 2.55L12 9.5l2.25-3.45C15.15 4.55 16.95 3.5 18.9 3.5 22.65 3.5 24.3 7.35 21.6 12.6 19 16.65 12 21 12 21Z" />
    </svg>
  )
}

function BubbleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M7 9h6M7 13h10" strokeLinecap="round" />
      <path d="M6.5 19.5 8 17H18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12.5Z" strokeLinejoin="round" />
    </svg>
  )
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M12 3v12" strokeLinecap="round" />
      <path d="m8 7 4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" strokeLinecap="round" />
    </svg>
  )
}

type PostCardProps = {
  post: Post
  onUpdate: (id: string, patch: Partial<Post>) => void
}

export function PostCard({ post, onUpdate }: PostCardProps) {
  const [showComments, setShowComments] = useState(false)

  const commentCount = useMemo(() => {
    function count(c: typeof post.comments): number {
      return c.reduce((acc, item) => acc + 1 + (item.replies ? count(item.replies) : 0), 0)
    }
    return count(post.comments)
  }, [post])

  function toggleLike() {
    const next = !post.likedByMe
    onUpdate(post.id, {
      likedByMe: next,
      likeCount: Math.max(0, post.likeCount + (next ? 1 : -1)),
    })
  }

  function handleShare() {
    onUpdate(post.id, { shareCount: post.shareCount + 1 })
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 text-left shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <div className="p-4 sm:p-5">
        <header className="flex gap-3">
          <img
            src={post.author.avatarUrl}
            alt=""
            className="size-12 shrink-0 rounded-full object-cover ring-1 ring-slate-200/80 dark:ring-slate-700/80"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <h2 className="truncate text-base font-semibold text-slate-900 dark:text-slate-100">
                {post.author.name}
              </h2>
              <span className="truncate text-sm text-slate-500 dark:text-slate-400">
                @{post.author.handle}
              </span>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500">{formatTime(post.createdAt)}</p>
          </div>
        </header>

        <p className="mt-4 whitespace-pre-wrap text-[15px] leading-relaxed text-slate-800 dark:text-slate-200">
          {post.content}
        </p>

        {post.images?.length ? (
          <div
            className={
              post.images.length > 1
                ? 'mt-4 grid grid-cols-2 gap-2'
                : 'mt-4'
            }
          >
            {post.images.map((src) => (
              <div
                key={src}
                className="overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800"
              >
                <img src={src} alt="" className="aspect-16/10 w-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 px-2 py-1 dark:border-slate-800/80 sm:px-3">
        <button
          type="button"
          onClick={toggleLike}
          className={
            post.likedByMe
              ? 'inline-flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30'
              : 'inline-flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60'
          }
        >
          <HeartIcon filled={!!post.likedByMe} />
          <span>{post.likeCount}</span>
        </button>
        <button
          type="button"
          onClick={() => setShowComments((v) => !v)}
          className={
            showComments
              ? 'inline-flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium text-violet-700 transition hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-950/30'
              : 'inline-flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60'
          }
        >
          <BubbleIcon />
          <span>{commentCount}</span>
        </button>
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60"
        >
          <ShareIcon />
          <span>{post.shareCount}</span>
        </button>
      </div>

      {showComments ? (
        <div className="border-t border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800/80 dark:bg-slate-950/40 sm:p-5">
          <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">Thread</h3>
          <CommentThread comments={post.comments} />
        </div>
      ) : null}
    </article>
  )
}
