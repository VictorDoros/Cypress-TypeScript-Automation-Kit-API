/// <reference types="cypress" />

declare namespace Cypress {
  interface EnvConfig {
    env: 'qa' | 'staging' | 'prod'
  }

  // Override Cypress.expose to be typed
  function expose<T extends keyof EnvConfig>(key: T): EnvConfig[T]
}
