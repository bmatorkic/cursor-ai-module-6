export type User = {
  id: string
  name: string
  handle: string
  avatarUrl: string
}

export type Comment = {
  id: string
  author: User
  body: string
  createdAt: string
  replies?: Comment[]
}

export type Post = {
  id: string
  author: User
  content: string
  images?: string[]
  createdAt: string
  likeCount: number
  shareCount: number
  comments: Comment[]
  likedByMe?: boolean
}
