import { CustomerEduApiClient } from 'postcare-plus-ts';

(async () => {
  const client = new CustomerEduApiClient({});
  await client.priorAuthorizations.listPriorAuthorizations({
    memberId: 'PCP-4471902',
  });
})();
