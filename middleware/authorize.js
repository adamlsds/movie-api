export function authorizeModification(req,res,next){
      const isChild = req.user.role === "child";
  const isDifferentUser =
    String(req.params.userId) !== String(req.user.id);

  if (isChild && isDifferentUser) {
    return res.status(403).json({
      error: "Access denied",
    });
  }

  next();
}
