# Oregon OData discovery record

## Confirmed evidence

The Oregon Legislature public OData service is documented by public third-party integrations and has this confirmed service root:

```text
https://api.oregonlegislature.gov/odata/odataservice.svc
```

Public integrations confirm these entity sets:

- `Measures`
- `MeasureSponsors`
- `MeasureHistoryActions`
- `MeasureVotes`
- `MeasureDocuments`
- `Committees`
- `CommitteeMeetings`
- `CommitteeAgendaItems`
- `CommitteeMembers`
- `Legislators`
- `LegislativeSessions`

## Confirmed measure fields

Public integrations show these measure fields:

- `SessionKey`
- `MeasurePrefix`
- `MeasureNumber`
- `CatchLine`
- `MeasureSummary`
- `CurrentLocation`
- `ChapterNumber`

## Confirmed sponsor fields

Public integrations show these measure-sponsor fields:

- `SessionKey`
- `MeasurePrefix`
- `MeasureNumber`
- `LegislatoreCode`
- `CommitteeCode`
- `SponsorType`
- `SponsorLevel`

## Confirmed history fields

Public integrations show these measure-history fields:

- `SessionKey`
- `MeasurePrefix`
- `MeasureNumber`
- `Chamber`
- `ActionDate`
- `ActionText`

## Confirmed session examples

Public integrations confirm session keys such as:

- `2026R1`
- `2025R1`

Session discovery should still retrieve `LegislativeSessions` rather than relying on a hardcoded value.

## Bill source URL pattern

The Oregon OLIS measure overview URL pattern is:

```text
https://olis.oregonlegislature.gov/liz/{SessionKey}/Measures/Overview/{MeasurePrefix}{MeasureNumber}
```

For example: `https://olis.oregonlegislature.gov/liz/2025R1/Measures/Overview/HB2000`

## Blocked live verification

Live requests from this environment could not resolve `api.oregonlegislature.gov` through DNS. This is a network/environment limitation, not proof that the service is unavailable.

Before treating live behavior as complete, run these checks from a network with DNS access:

```text
$metadata
/Measures?$top=5&$format=json
/LegislativeSessions?$top=100&$format=json
/Committees?$top=100&$format=json
/Measures?$filter=SessionKey%20eq%20%272026R1%27&$top=20&$format=json
```

Record the live HTTP status, headers, representative record shape, pagination behavior, and any authentication or throttling requirement.

## MVP implications

- The MVP adapter should use `Measures` for bill search and detail.
- `MeasureSponsors` and `MeasureHistoryActions` provide the primary sponsor and action relationships.
- Committee assignment details require live verification of the exact committee relationship fields.
- `CatchLine` is the likely bill title; `MeasureSummary` is the summary.
- `CurrentLocation` and `ChapterNumber` are status signals; status mapping must be documented and tested.
- Legislator entities are known but legislator endpoints remain out of MVP scope.
