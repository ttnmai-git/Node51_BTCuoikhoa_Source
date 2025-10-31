import { BadRequestException } from "../helpers/exception.helper"
import prisma from "../prisma/init.prisma"

export const checkPermission=async(req, res, next) => {     
    const user = req?.user //truyền từ middleware phía trước: protect
    if (!user){
        throw new BadRequestException('User not found')
    }
    //Nếu admin thì không cần kiểm tra
    if (user.roleId===1){
        next()
        return
    }
    //Lấy method
    const method=req.method
    //Lấy endpoit
    const endpoint=req.baseUrl + req.route?.path
    //Truy cập db
    const rolePermissionExist = await prisma.rolePermission.findFirst({
        where:{
            roleId:user.roleId,
            Permissions:{
                endpoint:endpoint,
                method:method
            },
            isActive:true
        }
    })
    if(!rolePermissionExist) throw new BadRequestException('User not Permission')   
        console.log(user, rolePermissionExist)
    next()
 }