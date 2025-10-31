import { BadRequestException } from "../common/helpers/exception.helper";
import prisma from "../common/prisma/init.prisma";
import fs from "fs"
import path from "path"

export const nguoidungService = {

    findAll: async function (req) {
        let { page, pageSize, filters } = req.query
        page = Number(page) > 0 ? Number(page) : 1
        pageSize = Number(pageSize) > 0 ? Number(pageSize) : 1
        const offset = (page - 1) * pageSize
        filters = JSON.parse(filters || "{}") || {};//nếu filter rỗng thì JSON.parse sẽ trả về undefined => khi đó thì thay bằng object rỗng
        //Xóa key có giá trị rỗng
        Object.entries(filters).forEach(([key, value]) => {//key, value là destructuring các mảng con
            if (value === null || value === undefined || value === '') {
                delete filters[key]
                return
            }
            //Thêm key contains khi lọc với cột content
            if (typeof value === "string") {
                filters[key] = {
                    contains: value,
                }
            }
        })

        const usersPromise = prisma.nguoiDung.findMany({
            skip: offset,
            take: pageSize,
            where: filters
        })
        const totalItemPromise = prisma.nguoiDung.count()
        const [users, totalItem] = await Promise.all([usersPromise, totalItemPromise])
        const totalPage = Math.ceil(totalItem / pageSize)
        return {
            page,
            pageSize,
            totalItem: totalItem,
            totalPage: totalPage,
            items: users || []
        }
    },

    findOne: async function (req) {
        const id = Number(req.params.id)
        const user = await prisma.nguoiDung.findUnique({
            where: {
                id: id
            }
        })
        return user
    },

    update: async function (req) {
        const id = Number(req.params.id)
        const { email, phone } = req.body
        const existingUser = await prisma.nguoiDung.findUnique({
            where: { id: id },
        })
        if (!existingUser)
            throw new BadRequestException('User not found')
        const updatedUser = await prisma.nguoiDung.update({
            where: { id: id },
            data: {
                email: email,
                phone: phone,
            },
        })
        return updatedUser
    },

    remove: async function (req) {
        const id = Number(req.params.id)        
        const existingUser = await prisma.nguoiDung.findUnique({
            where: { id: id },
        })
        if (!existingUser)
            throw new BadRequestException('User not found')
        const updatedUser = await prisma.nguoiDung.update({
            where: { id: id },
            data: {
                isDeleted: true,                
            },
        })
        return updatedUser
    },
    avatarLocal: async function (req) {
      // req.file is the `avatar` file
      // req.body will hold the text fields, if there were any
      //console.log(req.file)
      if (!req.file) {
         throw new BadRequestException("File not found")
      }
      await prisma.nguoiDung.update({
         where: {
            id: req.user.id
         },
         data: {
            avatar: req.file.filename
         }
      })
      if (req.user.avatar) {
         const oldFilePath = path.join("public/images", req.user.avatar)
         if (fs.existsSync(oldFilePath)) {
            fs.unlinkSync(oldFilePath)
         }
         //Xóa cloud
        // cloudinary.uploader.destroy(req.user.avatar)
      }
      return true;
   },
};