import { Sequelize} from "sequelize-typescript"
import { envConfig } from "../config/config.js"
const sequelize = new Sequelize(envConfig.connectionString as string)
try {
  sequelize.authenticate().then(()=> {
    console.log("Matched Authentication!!")
  }).catch((err)=>{
    console.log("Authentication not matched!!", err)
  })
} catch (error) {
  console.log(error)
  
}
export default sequelize