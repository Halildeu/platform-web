import React from 'react';
import type { DecisionIssue } from '../../app/services/usePolicyApprovalDecisions';

/** Names every request that was not decided; decided ones are not listed. */
export const DecisionIssues: React.FC<{
  total: number;
  issues: DecisionIssue[];
  showTitles?: boolean;
}> = ({ total, issues, showTitles = false }) =>
  issues.length === 0 ? null : (
    <div
      role="alert"
      className="mb-4 text-sm text-state-danger-text"
      data-testid="policy-approval-error"
    >
      {total > 1 && <p>{`${issues.length}/${total}`}</p>}
      <ul>
        {issues.map(({ id, title, message }) => (
          <li key={id}>{showTitles ? `${title}: ${message}` : message}</li>
        ))}
      </ul>
    </div>
  );
