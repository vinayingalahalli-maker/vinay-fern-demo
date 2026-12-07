export const CustomerEduApiEnvironment = {
  PostcarePlusDemoEnvironment: 'https://api.postcareplus.example.com/v1',
  LocalMockPrism: 'http://127.0.0.1:4010',
} as const;

export type CustomerEduApiEnvironment =
  (typeof CustomerEduApiEnvironment)[keyof typeof CustomerEduApiEnvironment];
