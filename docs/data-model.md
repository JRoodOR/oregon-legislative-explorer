# Data model

These are application-owned response models. The upstream adapter translates Oregon Legislature entities into these types.

## Session

```ts
type Session = {
  id: string;
  name: string;
  startDate?: string;
  endDate?: string;
  isCurrent?: boolean;
};
```

## CommitteeReference

```ts
type CommitteeReference = {
  id: string;
  name: string;
};
```

## PersonReference

```ts
type PersonReference = {
  id: string;
  name: string;
  party?: string;
  district?: string;
};
```

## BillSummary

```ts
type BillSummary = {
  id: string;
  number: string;
  title: string;
  summary?: string;
  status?: string;
  sessionId: string;
};
```

## BillAction

```ts
type BillAction = {
  date?: string;
  description: string;
  chamber?: string;
};
```

## BillDetail

```ts
type BillDetail = BillSummary & {
  sponsors: PersonReference[];
  committeeAssignments: CommitteeReference[];
  recentActions: BillAction[];
  sourceUrl?: string;
  updatedAt?: string;
};
```

## Page

```ts
type Page<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total?: number;
};
```

## ApiError

```ts
type ApiError = {
  error: {
    code: string;
    message: string;
  };
};
```

## Mapping rules

- Optional values use `undefined` or `null` consistently according to the chosen JSON convention.
- Empty arrays represent no known records, but missing upstream data should not be presented as authoritative if the relationship failed.
- Dates use ISO 8601 strings.
- Preserve source links where the upstream API provides them.
- Normalize bill numbers to a display form such as `HB 1234` while retaining a stable internal or upstream ID.
- Sort recent actions newest first when dates are available; when dates are unavailable, preserve upstream order only if documented.
