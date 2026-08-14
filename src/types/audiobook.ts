export interface Audiobook {
  id: string
  title: string
  author: string
  narrator?: string
  coverUrl: string
  duration: number
  accentColor: string
  description?: string
}
