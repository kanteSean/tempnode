const os = require("os"
)
const user = os.userInfo()
const op= os.uptime()
console.log(user)
console.log(`the system is up fr ${op} minutes`)

const gt={name:
    os.type(),
   type: os.type(),
   releas:os.release(),
totalmem:os.totalmem()
}
console.log(gt)