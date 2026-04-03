
exports.me  = (req,res)=>{
   setTimeout(()=>{
     return res.json({auth:true})
   },1000)
};