// Plain in-memory "database" (lost when server restarts — perfect for a demo)
export const users: DemoUser[] = [];
export const sessions = new Map<string, string>(); // session token → username
