import { tokenService } from "../../services/token.service";
import {UnauthorizedException } from "../helpers/exception.helper";
import prisma from "../prisma/init.prisma";

export const protect = async (req, res, next) => { 
    const authorization= req.headers.authorization
    if (!authorization) throw new UnauthorizedException("Not Authorization"); // 401: logout người dùng
    const [type, accessToken] = authorization?.split(" ")
    if (type !== "Bearer") throw new UnauthorizedException("Type Token Invalid");
    if (!accessToken) throw new UnauthorizedException("Not Access Token");
    //Kiểm tra accessToken
    const { userId } = tokenService.verifyAccessToken(accessToken);
    //Lấy thông tin user trong CSDL
    const user = await prisma.nguoiDung.findUnique({
        where: {
            id: userId,
        },
    });
    if(!user) throw new UnauthorizedException("Not User")
    //Fill thông tin user cho các middleware chạy sau middleware này và hàm get-info mà không cần decode lại
    req.user = user   //key user được thêm vào nếu đã có thì ghi đè
    //console.log(user)
    next()
 }