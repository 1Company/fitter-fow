import type { ReactNode } from "react";

export function InHetKort({ punten }: { punten: ReactNode[] }) {
  return (
    <aside className="kb-kader kb-kort" aria-labelledby="in-het-kort">
      <h2 id="in-het-kort" className="kb-kader-kop">In het kort</h2>
      <ul>
        {punten.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </aside>
  );
}

export function ZekerOnzeker({ zeker, onzeker }: { zeker: ReactNode[]; onzeker: ReactNode[] }) {
  return (
    <aside className="kb-kader kb-zeker" aria-labelledby="zeker-onzeker">
      <h2 id="zeker-onzeker" className="kb-kader-kop">Wat we zeker weten, en wat niet</h2>
      <div className="kb-zeker-kolommen">
        <div>
          <h3>Stevig onderbouwd</h3>
          <ul className="kb-lijst-zeker">
            {zeker.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Nog niet zeker</h3>
          <ul className="kb-lijst-onzeker">
            {onzeker.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}

export function ProbeerDezeWeek({ children }: { children: ReactNode }) {
  return (
    <aside className="kb-kader kb-probeer" aria-labelledby="probeer-deze-week">
      <h2 id="probeer-deze-week" className="kb-kader-kop">Probeer deze week</h2>
      {children}
    </aside>
  );
}

export function VoorWerkgevers({ children }: { children: ReactNode }) {
  return (
    <aside className="kb-kader kb-werkgever" aria-labelledby="voor-werkgevers">
      <h2 id="voor-werkgevers" className="kb-kader-kop">Voor werkgevers</h2>
      {children}
    </aside>
  );
}
