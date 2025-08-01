import auth from "../Utils/auth.js";

const verifyAuth = async (req, res, next) => {
    let token = req.headers?.authorization?.split(" ")[1];

    if(token){
        let payload = await auth.decodeToken(token);
        
        if(Math.floor(+new Date()/1000) < payload.exp){
            req.headers.id = payload.id;
            next();
        } else {
            res.status(401).send({message: "Session Expired", error: true, success: false})
        }
    }else {
        res.status(401).send({message: "Unauthorized User", error: true, success: false})
    }
}

export default verifyAuth