import { useState, type FormEvent } from 'react'
import type { Post, User } from '../types/feed'

const currentUser: User = {
  id: 'me',
  name: 'You',
  handle: 'you',
  avatarUrl: 'https://i.pravatar.cc/128?img=68',
}

type PostComposerProps = {
  onCreate: (post: Post) => void
}

export function PostComposer({ onCreate }: PostComposerProps) {
  const [content, setContent] = useState('')
  const [imageUrl, setImageUrl] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = content.trim()
    if (!trimmed) return

    const images = imageUrl.trim()
      ? [imageUrl.trim()]
      : undefined

    const post: Post = {
      id: `local-${crypto.randomUUID()}`,
      author: currentUser,
      content: trimmed,
      images,
      createdAt: new Date().toISOString(),
      likeCount: 0,
      shareCount: 0,
      comments: [],
      likedByMe: false,
    }

    onCreate(post)
    setContent('')
    setImageUrl('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
    >
      <div className="flex gap-3">
        <img
          src={currentUser.avatarUrl}
          alt=""
          className="mt-1 size-11 shrink-0 rounded-full object-cover ring-2 ring-violet-500/20"
        />
        <div className="min-w-0 flex-1 space-y-3 text-left">
          <div>
            <label htmlFor="post-content" className="sr-only">
              What is happening?
            </label>
            <textarea
              id="post-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={3}
              placeholder="What is happening?"
              className="w-full resize-none rounded-xl border border-transparent bg-slate-50 px-3 py-2.5 text-[15px] text-slate-900 outline-none ring-violet-500/30 placeholder:text-slate-400 focus:border-violet-500/40 focus:bg-white focus:ring-2 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900"
            />
          </div>
          <div>
            <label htmlFor="post-image" className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
              Image URL (optional)
            </label>
            <input
              id="post-image"
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://…"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-violet-500/30 focus:border-violet-500/40 focus:ring-2 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <button
              type="submit"
              disabled={!content.trim()}
              className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-violet-600 to-fuchsia-600 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-violet-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
