export type ColumnId = 'todo' | 'in-progress' | 'done'

export type Priority = 'low' | 'medium' | 'high' | 'urgent'

export type Task = {
  id: string
  title: string
  columnId: ColumnId
  assignees: string[]
  dueDate: string
  priority: Priority
}

export type ColumnDef = {
  id: ColumnId
  title: string
  accentClass: string
}
