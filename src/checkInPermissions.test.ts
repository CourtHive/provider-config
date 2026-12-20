import { grantCoversMethod, isMutationAllowed } from './index';
import { expect, it } from 'vitest';

it('requires the same permission for explicit match presence as for check-in and check-out', () => {
  for (const method of ['setParticipantCheckInState', 'checkInParticipant', 'checkOutParticipant']) {
    expect(grantCoversMethod('canEditParticipantDetails', method)).toBe(true);
    expect(grantCoversMethod('canEnterScores', method)).toBe(false);
    expect(isMutationAllowed(method, { canEditParticipantDetails: false })).toBe(false);
    expect(isMutationAllowed(method, { canEditParticipantDetails: true })).toBe(true);
  }
});
