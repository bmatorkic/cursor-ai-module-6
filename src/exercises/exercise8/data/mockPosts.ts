import type { Post, User } from '../types/feed'

const u = (
  id: string,
  name: string,
  handle: string,
  img: number,
): User => ({
  id,
  name,
  handle,
  avatarUrl: `https://i.pravatar.cc/128?img=${img}`,
})

export const initialPosts: Post[] = [
  {
    id: 'p1',
    author: u('1', 'Maya Chen', 'mayac', 5),
    content:
      'Shipped a new dashboard today. Huge thanks to the team for the late-night polish pass — the micro-interactions feel *chef kiss*.',
    images: [
      'https://picsum.photos/seed/feed1a/900/520',
      'https://picsum.photos/seed/feed1b/900/520',
    ],
    createdAt: '2026-05-13T14:20:00Z',
    likeCount: 128,
    shareCount: 9,
    likedByMe: true,
    comments: [
      {
        id: 'c1',
        author: u('2', 'Jordan Lee', 'jordanl', 12),
        body: 'Those gradients are so clean. What stack are you using for charts?',
        createdAt: '2026-05-13T14:35:00Z',
        replies: [
          {
            id: 'c1r1',
            author: u('1', 'Maya Chen', 'mayac', 5),
            body: 'Mostly Recharts + a thin wrapper for theming. Happy to share the repo snippet.',
            createdAt: '2026-05-13T14:41:00Z',
          },
        ],
      },
      {
        id: 'c2',
        author: u('3', 'Sam Rivera', 'samr', 33),
        body: 'Congrats on the launch!',
        createdAt: '2026-05-13T15:02:00Z',
      },
    ],
  },
  {
    id: 'p2',
    author: u('4', 'Alex Morgan', 'alexm', 8),
    content:
      'Hot take: infinite scroll is fine if you preserve scroll position on back navigation and show a clear loading affordance.',
    images: ['https://picsum.photos/seed/feed2/900/480'],
    createdAt: '2026-05-13T11:10:00Z',
    likeCount: 84,
    shareCount: 14,
    comments: [
      {
        id: 'c3',
        author: u('5', 'Riley Park', 'rileyp', 16),
        body: 'Yes — the “skeleton at the bottom” pattern beats a full-screen spinner every time.',
        createdAt: '2026-05-13T11:22:00Z',
        replies: [
          {
            id: 'c3r1',
            author: u('4', 'Alex Morgan', 'alexm', 8),
            body: 'Exactly. Users need a sense of continuity.',
            createdAt: '2026-05-13T11:28:00Z',
            replies: [
              {
                id: 'c3r1a',
                author: u('5', 'Riley Park', 'rileyp', 16),
                body: 'If you want, I can link the article I wrote on scroll restoration.',
                createdAt: '2026-05-13T11:40:00Z',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'p3',
    author: u('6', 'Taylor Brooks', 'taylorb', 9),
    content:
      'Weekend hike was unreal. No code, just fog, pine, and a very questionable trail map.',
    createdAt: '2026-05-12T18:45:00Z',
    likeCount: 256,
    shareCount: 6,
    comments: [],
  },
]

export function createPlaceholderBatch(startIndex: number, count: number): Post[] {
  return Array.from({ length: count }, (_, i) => {
    const n = startIndex + i
    return {
      id: `placeholder-${n}`,
      author: u(`ph-${n}`, `Explorer ${n}`, `explorer${n}`, (n % 70) + 1),
      content:
        'This post was appended by the infinite scroll placeholder. Replace with API results.',
      images:
        n % 2 === 0
          ? [`https://picsum.photos/seed/scroll${n}/880/500`]
          : undefined,
      createdAt: new Date(Date.now() - n * 3600_000).toISOString(),
      likeCount: 12 + (n % 40),
      shareCount: n % 5,
      comments: [],
    }
  })
}
