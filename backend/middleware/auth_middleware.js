const isAuthenticated=(req,res,next) => {
if(req.session.UserId){
  return(next);
}
return res.status(401).json({
  success:false,
  message:'access denied'
})
}
module.exports=isAuthenticated;
