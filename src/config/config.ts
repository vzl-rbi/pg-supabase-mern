import "dotenv/config"; 

export const envConfig = {
  PORT : process.env.port,
  connectionString: process.env.CONNECTION_STRING  
}