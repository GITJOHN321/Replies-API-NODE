import 'dotenv/config'

export default {
  datasource: {
    url: process.env.DATABASE_URL ?? "mysql://appuser:password123@localhost:3306/appdb",
  },
}