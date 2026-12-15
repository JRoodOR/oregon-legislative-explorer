export type Session = {
  id: string
  name: string
  startDate?: string
  endDate?: string
  isCurrent?: boolean
}

export type CommitteeReference = {
  id: string
  name: string
}

export type PersonReference = {
  id: string
  name: string
  party?: string
  district?: string
}

export type BillSummary = {
  id: string
  number: string
  title: string
  summary?: string
  status?: string
  sessionId: string
}

export type BillAction = {
  date?: string
  description: string
  chamber?: string
}

export type BillDetail = BillSummary & {
  sponsors: PersonReference[]
  committeeAssignments: CommitteeReference[]
  recentActions: BillAction[]
  sourceUrl?: string
  updatedAt?: string
}

export type Page<T> = {
  items: T[]
  page: number
  pageSize: number
  total?: number
}

export type ApiError = {
  error: {
    code: string
    message: string
  }
}
