import express from "express";
import bcrypt from "bcryptjs"
import {findByUsername, getWatchlist,addMovie,updateMovie,deleteMovie} from "../utils/db.js"
import { authenticate ,signToken} from "../middleware/authenticate.js";
import {authorizeModification } from "../middleware/authorize.js";
const router=express.Router()
export default router


router.post("/auth/login",async (req,res)=>{
    const { username, password } = req.body;
    if(!username || !password){
  return res.status(400).json({message:"Please Enter username and password"})
    }
  const user=findByUsername(username)
  if(!user){
    return res.status(401).json({message:"Invalid credentials"})
  }
  const match=await bcrypt.compare(password,user.passwordHash)
  if(match){
    const {passwordHash,_password,...profile}=user
    const token =signToken(profile)

    res.status(200).json({user:profile,token})
  }
else {
   return res.status(401).json({message:"Invalid credentials"})
}
})

router.get("/watchlist/:userId",authenticate,(req,res)=>{
const watchlist=getWatchlist(req.params.userId)
 if (watchlist === null) {
    return res.status(404).json({
      error: "User not found",
    });
  }
  res.status(200).json({watchlist})
})

//"/watchlist/which_users_watchlist/movies_to_put"
router.post("/watchlist/:userId/movies",authenticate,authorizeModification,(req,res)=>{
 const movie = addMovie(req.params.userId, req.body);

    if (!movie) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.status(201).json({ message: "Movie added" });
}) 

//"/watchlist/which_users_watchlist/movies/:movieId_to_update"
router.put("/watchlist/:userId/movies/:movieId",authenticate,authorizeModification,(req,res)=>{
   const movie = updateMovie(
      req.params.userId,
      req.params.movieId,
      req.body
    );

    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }
    return res.status(200).json({ message: "Movie updated" });
})

//"/watchlist/which_users_watchlist/movies/:movieId_to_delete"
router.delete("/watchlist/:userId/movies/:movieId",authenticate,authorizeModification,(req,res)=>{
    const deleted = deleteMovie(
      req.params.userId,
      req.params.movieId
    );

    if (!deleted) {
      return res.status(404).json({ error: "Movie not found" });
    }

    return res.status(200).json({ message: "Movie deleted" });
})

