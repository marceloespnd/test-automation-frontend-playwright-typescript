export interface Credentials {
  username: string;
  password: string;
}

export function getOrangeHrmCredentials(): Credentials {
  return {
    username: process.env.ORANGEHRM_USERNAME ?? 'Admin',
    password: process.env.ORANGEHRM_PASSWORD ?? 'admin123'
  };
}
