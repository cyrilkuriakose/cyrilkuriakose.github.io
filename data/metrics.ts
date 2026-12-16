/** A single quantified claim. */
export type Metric = {
  /** Stable and unique. */
  id: string;
  /** The number as it should render, e.g. "97%", "15+". */
  value: string;
  /** Short caption, e.g. "Major incident SLA compliance". */
  label: string;
};
