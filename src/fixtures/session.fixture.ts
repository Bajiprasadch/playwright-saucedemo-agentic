import { test as base } from '@playwright/test';
import { SessionHelper } from '@helpers/sessionHelper';

type SessionFixtures = {
  sessionHelper: SessionHelper;
};

export const sessionTest = base.extend<SessionFixtures>({
  sessionHelper: async ({ context }, use) => {
    await use(new SessionHelper(context));
  },
});
