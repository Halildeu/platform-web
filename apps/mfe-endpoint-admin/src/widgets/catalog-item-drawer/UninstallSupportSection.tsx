import React from 'react';

import {
  useApproveCatalogUninstallSettingsChangeMutation,
  useListCatalogUninstallSettingsChangesQuery,
  useProposeCatalogUninstallSupportMutation,
  useRejectCatalogUninstallSettingsChangeMutation,
} from '../../app/services/endpointAdminApi';
import { readManageGate } from '../../app/services/manage-gate';
import { readSessionKey, recheckSession } from '../../app/services/session-context';
import { useCurrentEndpointAdminActor } from '../../app/services/useCurrentEndpointAdminActor';
import type { CatalogItemStatus } from '../../entities/endpoint-software-catalog/types';
import { readErrorDetail, readErrorStatus } from '../../entities/endpoint-uninstall/types';
import { useEndpointAdminI18n } from '../../i18n';

/**
 * platform-web #922 — removal-support setting of an existing catalog item.
 *
 * The flag is not part of the catalog PUT body: the backend only changes it
 * through a maker-checker change request on an APPROVED item (one admin
 * proposes, a different one approves). It therefore lives next to the metadata
 * form, with its own actions, rather than behind the form's Save button.
 *
 * Every client guard here is UX only; the backend stays authoritative and its
 * 403 / 409 answers are always surfaced.
 *
 * `uninstall_protected` is deliberately not offered: lifting it needs an
 * elevated approver role the backend does not have yet.
 */
export interface UninstallSupportSectionProps {
  /** Catalog row UUID — not the `catalogItemId` slug. */
  catalogItemUuid: string;
  status: CatalogItemStatus;
  /** Undefined when the server did not send the flag; never guessed. */
  uninstallSupported?: boolean;
  canManage: boolean;
}

const KEY = 'endpointAdmin.catalog.uninstallSupport';
const REASON_MAX = 2000;

type Outcome = 'proposed' | 'approved' | 'rejected';

export const UninstallSupportSection: React.FC<UninstallSupportSectionProps> = ({
  catalogItemUuid,
  status,
  uninstallSupported,
  canManage,
}) => {
  const { t } = useEndpointAdminI18n();
  const { subject } = useCurrentEndpointAdminActor();
  const reasonId = React.useId();

  const {
    currentData: changes,
    isLoading,
    isFetching,
    isError,
  } = useListCatalogUninstallSettingsChangesQuery(catalogItemUuid);
  const [propose, proposeState] = useProposeCatalogUninstallSupportMutation();
  const [approve, approveState] = useApproveCatalogUninstallSettingsChangeMutation();
  const [reject, rejectState] = useRejectCatalogUninstallSettingsChangeMutation();

  const [reason, setReason] = React.useState('');
  const [done, setDone] = React.useState<Outcome | null>(null);
  const [error, setError] = React.useState<{ headline: string; detail: string | null } | null>(
    null,
  );

  // Shown to this user, for this tenant — compared again when a decision is sent.
  const [openedFor] = React.useState(readSessionKey);

  const pending = changes?.find(
    (c) =>
      c.catalogItemId === catalogItemUuid &&
      c.field === 'UNINSTALL_SUPPORTED' &&
      c.state === 'PROPOSED',
  );
  const busy =
    isFetching || proposeState.isLoading || approveState.isLoading || rejectState.isLoading;
  const trimmedReason = reason.trim();
  const isOwnRequest = Boolean(pending && subject && pending.proposedBy === subject);

  const run = async (send: () => { unwrap: () => Promise<unknown> }, outcome: Outcome) => {
    setDone(null);
    setError(null);
    if (!readManageGate() || readSessionKey() !== openedFor) {
      setError({ headline: t(`${KEY}.error.forbidden`), detail: null });
      recheckSession();
      return;
    }
    try {
      await send().unwrap();
      setDone(outcome);
      setReason('');
    } catch (err: unknown) {
      const code = readErrorStatus(err);
      const kind = code === 403 ? 'forbidden' : code === 409 ? 'conflict' : 'generic';
      setError({ headline: t(`${KEY}.error.${kind}`), detail: readErrorDetail(err) });
    }
  };

  const valueKey =
    typeof uninstallSupported !== 'boolean' ? 'unknown' : uninstallSupported ? 'on' : 'off';

  const reasonField = (
    <label htmlFor={reasonId}>
      {t(`${KEY}.reasonLabel`)}
      <textarea
        id={reasonId}
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        maxLength={REASON_MAX}
        rows={2}
        disabled={!canManage || busy}
        data-testid="uninstall-support-reason"
      />
    </label>
  );

  const renderActions = () => {
    if (isLoading) {
      return <p className="catalog-item-drawer__status">{t(`${KEY}.loading`)}</p>;
    }
    // Without the request list we cannot tell whether a decision is pending.
    if (isError || !changes) {
      return (
        <p
          className="catalog-item-drawer__status catalog-item-drawer__status--error"
          data-testid="uninstall-support-load-error"
        >
          {t(`${KEY}.loadError`)}
        </p>
      );
    }
    if (pending) {
      return (
        <>
          <p className="catalog-item-drawer__status" data-testid="uninstall-support-pending">
            {t(`${KEY}.pending.${pending.newValue ? 'on' : 'off'}`)}{' '}
            {t(`${KEY}.pending.proposedBy`)} {pending.proposedBy}
            {pending.reason ? ` — ${pending.reason}` : ''}
          </p>
          {isOwnRequest && (
            <p
              className="catalog-item-drawer__hint catalog-item-drawer__hint--warn"
              data-testid="uninstall-support-own-request"
            >
              {t(`${KEY}.ownRequest`)}
            </p>
          )}
          {reasonField}
          <p className="catalog-item-drawer__hint">{t(`${KEY}.rejectNeedsReason`)}</p>
          <button
            type="button"
            disabled={!canManage || busy || !subject || isOwnRequest}
            onClick={() =>
              run(
                () =>
                  approve({
                    catalogItemUuid,
                    requestId: pending.id,
                    ...(trimmedReason ? { reason: trimmedReason } : {}),
                  }),
                'approved',
              )
            }
            data-testid="uninstall-support-approve"
          >
            {t(`${KEY}.approve`)}
          </button>
          <button
            type="button"
            disabled={!canManage || busy || !trimmedReason}
            onClick={() =>
              run(
                () =>
                  reject({ catalogItemUuid, requestId: pending.id, rejectReason: trimmedReason }),
                'rejected',
              )
            }
            data-testid="uninstall-support-reject"
          >
            {t(`${KEY}.reject`)}
          </button>
        </>
      );
    }
    if (status !== 'APPROVED') {
      return (
        <p className="catalog-item-drawer__hint" data-testid="uninstall-support-not-approved">
          {t(`${KEY}.notApproved`)}
        </p>
      );
    }
    if (typeof uninstallSupported !== 'boolean') return null;
    return (
      <>
        {reasonField}
        <button
          type="button"
          disabled={!canManage || busy}
          onClick={() =>
            run(
              () =>
                propose({
                  catalogItemUuid,
                  newValue: !uninstallSupported,
                  ...(trimmedReason ? { reason: trimmedReason } : {}),
                }),
              'proposed',
            )
          }
          data-testid="uninstall-support-propose"
        >
          {t(`${KEY}.propose.${uninstallSupported ? 'off' : 'on'}`)}
        </button>
      </>
    );
  };

  return (
    <section
      className="catalog-item-drawer__form"
      aria-label={t(`${KEY}.heading`)}
      data-testid="uninstall-support-section"
    >
      <h4>{t(`${KEY}.heading`)}</h4>
      <p data-testid="uninstall-support-value">{t(`${KEY}.value.${valueKey}`)}</p>
      <p className="catalog-item-drawer__hint">{t(`${KEY}.help`)}</p>
      {renderActions()}
      {done && (
        <p
          role="status"
          className="catalog-item-drawer__status"
          data-testid="uninstall-support-done"
        >
          {t(`${KEY}.done.${done}`)}
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="catalog-item-drawer__status catalog-item-drawer__status--error"
          data-testid="uninstall-support-error"
        >
          {error.headline}
          {error.detail ? ` ${error.detail}` : ''}
        </p>
      )}
    </section>
  );
};

export default UninstallSupportSection;
