# Court selection and court numbers (android + windows)

- Booking screen: tap exact courts (Auto pick / Clear) instead of the +/- counter.
  Partly free slots are amber with "n/N free"; full only when no court is free.
- Court backfill waits for the saved settings and bookings before writing.
- Two bookings holding the same court at once are repaired to different courts.
  Back up first: a repaired booking can differ from its old receipt.
- New `court_labels` on bookings keeps old bills unchanged after a rename.
- Court names on receipts, owner message, merged bill, Excel, daily table, calendar.
- Reports: "By court" table on screen, Excel and PDF (turf amount before discount).

Test on a device: the booking screen, the daily table image and the report PDF.
