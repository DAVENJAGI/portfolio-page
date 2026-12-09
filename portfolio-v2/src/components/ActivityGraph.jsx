import { useMemo } from 'react';
import { useActivity } from '../hooks/useActivity';
import { dayKey } from '../utils/dates';
import Async from './Async';

const level = (c) => (c === 0 ? 0 : c < 3 ? 1 : c < 6 ? 2 : c < 9 ? 3 : 4);

function Body({ d }) {
  const g = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setDate(today.getDate() - 364 - today.getDay()); // begin on a Sunday
    const cells = [], months = [];
    let total = 0, streak = 0;
    for (let i = 0; i < 365 + today.getDay(); i++) {
      const x = new Date(start);
      x.setDate(start.getDate() + i);
      const c = d.days[dayKey(x)] || 0;
      total += c;
      cells.push({ k: dayKey(x), c });
      if (x.getDay() === 0 && x.getDate() <= 7) {
        months.push({ w: Math.floor(i / 7), m: x.toLocaleString('en', { month: 'short' }) });
      }
    }
    for (let i = cells.length - 1; i >= 0; i--) {
      if (cells[i].c > 0) streak++;
      else if (i !== cells.length - 1) break;
    }
    return { cells, months, total, streak, weeks: Math.ceil(cells.length / 7) };
  }, [d]);

  return (
    <div>
      <div className="hd">
        {g.total} contributions in the last year · streak {g.streak} day{g.streak === 1 ? '' : 's'}
      </div>
      <div className="gscroll">
        <div className="gm" style={{ gridTemplateColumns: `repeat(${g.weeks}, 11px)` }}>
          {g.months.map((m) => <span key={m.w} style={{ gridColumn: m.w + 1 }}>{m.m}</span>)}
        </div>
        <div className="gg">
          {g.cells.map((c) => (
            <div key={c.k} className={`c c${level(c.c)}`}
                 title={`${c.c} contribution${c.c === 1 ? '' : 's'} on ${c.k}`} />
          ))}
        </div>
      </div>
      <div className="gf">
        <span>
          {d.source === 'sample'
            ? 'Sample data. Add your own "days" under activity in portfolio.json.'
            : 'Activity from your projects and commits'}
        </span>
        <span className="lg">Less {[0, 1, 2, 3, 4].map((n) => <span key={n} className={`c c${n}`} />)} More</span>
      </div>
    </div>
  );
}

export default function ActivityGraph() {
  const res = useActivity();
  return <div className="gbox"><Async res={res}>{(d) => <Body d={d} />}</Async></div>;
}
