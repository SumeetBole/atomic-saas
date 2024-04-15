import { Client, Account } from 'appwrite';

const REACT_APP_APPWRITE_ENDPOINT = "https://appwrite.aletheia.com.br/v1"
const REACT_APP_APPWRITE_PROJECT_ID = "661d05d63034c9cccfad"

export const client = new Client();

client
  .setEndpoint(REACT_APP_APPWRITE_ENDPOINT)
  .setProject(REACT_APP_APPWRITE_PROJECT_ID)

export const account = new Account(client);
export { ID } from 'appwrite';
