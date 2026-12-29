// Programme status vocabulary. 'on-going' is the pre-spine value and maps to
// 'running' until the data migration (backend/apply-spine.js) has run.
export type ProgrammeStatus =
  | 'running'
  | 'upcoming'
  | 'completed'
  | 'planned'
  | 'agreed_not_started'
  | 'on-going';

export const statusLabel = (status: ProgrammeStatus): string => {
  switch (status) {
    case 'upcoming':
      return 'Upcoming';
    case 'completed':
      return 'Completed';
    case 'planned':
      return 'Planned';
    case 'agreed_not_started':
      return 'Agreed, not started';
    default:
      return 'Running';
  }
};

export const statusPillClass = (status: ProgrammeStatus): string => {
  switch (status) {
    case 'running':
    case 'on-going':
      return 'bg-ek-lime text-ek-900';
    case 'upcoming':
      return 'bg-ek-mist text-ek-800';
    default:
      return 'bg-ek-sand text-ek-muted';
  }
};

/** Sort position within an area of work: running, then upcoming, then completed. */
export const statusRank = (status?: ProgrammeStatus | null): number => {
  switch (status) {
    case 'running':
    case 'on-going':
      return 0;
    case 'upcoming':
    case 'planned':
    case 'agreed_not_started':
      return 1;
    case 'completed':
      return 2;
    default:
      return 3;
  }
};
