import type { Comment } from '../types/feed'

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

type CommentItemProps = {
  comment: Comment
  depth: number
}

function CommentItem({ comment, depth }: CommentItemProps) {
  const maxDepth = 4
  const indent = Math.min(depth, maxDepth)

  return (
    <li className="list-none">
      <div
        className="flex gap-3 rounded-xl py-2"
        style={{ paddingLeft: indent ? indent * 12 : 0 }}
      >
        <img
          src={comment.author.avatarUrl}
          alt=""
          className="mt-0.5 size-9 shrink-0 rounded-full object-cover ring-1 ring-slate-200/80 dark:ring-slate-700/80"
        />
        <div className="min-w-0 flex-1 text-left">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="truncate font-semibold text-slate-900 dark:text-slate-100">
              {comment.author.name}
            </span>
            <span className="truncate text-sm text-slate-500 dark:text-slate-400">
              @{comment.author.handle}
            </span>
            <span className="text-xs text-slate-400 dark:text-slate-500">
              · {formatTime(comment.createdAt)}
            </span>
          </div>
          <p className="mt-1 whitespace-pre-wrap text-[15px] leading-snug text-slate-700 dark:text-slate-300">
            {comment.body}
          </p>
        </div>
      </div>
      {comment.replies?.length ? (
        <ul className="border-l border-slate-200/90 pl-3 dark:border-slate-700/90">
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} depth={depth + 1} />
          ))}
        </ul>
      ) : null}
    </li>
  )
}

type CommentThreadProps = {
  comments: Comment[]
}

export function CommentThread({ comments }: CommentThreadProps) {
  if (!comments.length) {
    return (
      <p className="rounded-lg bg-slate-50 px-3 py-4 text-center text-sm text-slate-500 dark:bg-slate-900/50 dark:text-slate-400">
        No comments yet. Be the first to join the thread.
      </p>
    )
  }

  return (
    <ul className="space-y-1">
      {comments.map((c) => (
        <CommentItem key={c.id} comment={c} depth={0} />
      ))}
    </ul>
  )
}
