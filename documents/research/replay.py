"""Run with Python 3.9+. Synthetic specification checks only, with no LLM or training."""

import calendar
import datetime as dt
import sqlite3
from collections import Counter
from contextlib import closing

# The upper parameter is a calendar date for one contract and an instant for the other.
# For a date SQLite receives midnight. All times are UTC, with one-second precision.
INCLUSIVE = 'event_time <= :upper'
NEXT_DAY = "event_time < datetime(:upper, 'start of day', '+1 day')"
SCOPED = f"CASE WHEN :contract = 'whole_day' THEN {NEXT_DAY} ELSE {INCLUSIVE} END"


def check_month(db, year, month):
    start = dt.datetime(year, month, 1)
    last = start.replace(day=calendar.monthrange(year, month)[1])
    second = dt.timedelta(seconds=1)
    cutoff = last.replace(hour=11, minute=30)
    following = last + dt.timedelta(days=1)
    events = (start - second, start, last, cutoff - second, cutoff, cutoff + second,
              last.replace(hour=16, minute=45), following - second, following)
    db.execute('DELETE FROM events')
    db.executemany('INSERT INTO events VALUES (?, ?)', [(i, str(t)) for i, t in enumerate(events)])
    for contract, upper in [('whole_day', last), ('as_of', cutoff)]:
        # Independent oracle compares the calendar fields, or the exact cutoff.
        expected = {i for i, t in enumerate(events) if t >= start and
                    (t.date() <= upper.date() if contract == 'whole_day' else t <= upper)}
        params = dict(lower=str(start), upper=str(upper), contract=contract)
        for policy, predicate in [('unchanged', INCLUSIVE), ('unconditional', NEXT_DAY),
                                  ('scoped', SCOPED)]:
            sql = 'SELECT id FROM events WHERE event_time >= :lower AND (' + predicate + ')'
            got = {row[0] for row in db.execute(sql, params)}
            valid = got == expected
            predicted = policy == 'scoped' or (policy == 'unchanged') == (contract == 'as_of')
            if valid != predicted:
                raise AssertionError((year, month, contract, policy, expected, got))
            yield contract, policy, valid


def main():
    totals, passes = Counter(), Counter()
    with closing(sqlite3.connect(':memory:')) as db:
        db.execute('CREATE TABLE events(id INTEGER PRIMARY KEY, event_time TEXT NOT NULL)')
        for month in range(1, 13):
            for contract, policy, ok in check_month(db, 2024, month):
                totals[contract, policy] += 1
                passes[contract, policy] += int(ok)
    print('Synthetic contract checks only. No agent was trained or evaluated.')
    for key, total in totals.items():
        print(f'{key[0]:10s} {key[1]:14s} {passes[key]}/{total}')
    print(f'{sum(totals.values())} checks matched their expected pass/fail outcomes.')


if __name__ == '__main__':
    main()
