const errorMiddleware = (err , req,res,next) =>{
    console.log('ERROR:', err)
    const statusCode = err.statusCode || 500;
    return res.status(statusCode).josn({success:false, message:err.message || "Internal  Server error"})
}
export default errorMiddleware