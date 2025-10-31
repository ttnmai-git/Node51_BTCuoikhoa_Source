import express from 'express'
import authRouter from "./auth.router";
import nguoidungRouter from './nguoidung.router';

const rootRouter=express.Router()
rootRouter.use("/auth", authRouter)
rootRouter.use("/users", nguoidungRouter)

export default rootRouter
