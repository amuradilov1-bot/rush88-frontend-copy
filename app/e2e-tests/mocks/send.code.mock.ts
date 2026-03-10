import { Route } from '@playwright/test';

export const codeResponseProps = {"result":true,"message":null};

export function mockCode(route: Route, expectedToken: string, overrides = {}) {
  const authHeader = route.request().headers()['authorization'];
  if (authHeader !== `Bearer ${expectedToken}`) {
    throw new Error(`Expected Bearer token "${expectedToken}", got "${authHeader}"`);
  }

  const body = route.request().postDataJSON();
  if (!body.email) throw new Error('Email is required in request body');

  route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ ...codeResponseProps, ...overrides }),
  });
}