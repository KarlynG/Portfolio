import type { ReactNode } from 'react';

interface Props {
  id: string;
  title: string;
  lead?: string;
  children: ReactNode;
}

const Section = ({ id, title, lead, children }: Props) => (
  <section id={id} className="section" aria-labelledby={`${id}-title`}>
    <div className="col">
      <div className="section-head">
        <h2 id={`${id}-title`}>{title}</h2>
        {lead && <p>{lead}</p>}
      </div>
      {children}
    </div>
  </section>
);

export default Section;
