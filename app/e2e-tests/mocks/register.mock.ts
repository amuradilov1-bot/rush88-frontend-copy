import { Route } from '@playwright/test';

const registerResponseProps = {
  auth: {
    access_token: 'fake-jwt-token-123',
    refresh_token: 'fake-jwt-token-456',
    token_type: "bearer",
    expires_in: 31536000,
    session_uuid: "81d8e341-2478-43c9-8ed4-c14195f1473e"
  },
  user: {
    id: 12344,
  },
};

export function mockRegister(route: Route, overrides = {}) {
  route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ ...registerResponseProps, ...overrides })
  });
}