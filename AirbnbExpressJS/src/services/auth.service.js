import { BadRequestException } from "../common/helpers/exception.helper";
import prisma from "../common/prisma/init.prisma";
import bcrypt from "bcrypt"
import { tokenService } from "./token.service";

export const authService = {
    signup: async function (req) {
        const { name, email, pass_word  } = req.body;
        const userExist = await prisma.nguoiDung.findUnique({
            where: {
                email: email,
            }
        })        
        if (userExist) {
            throw new BadRequestException("This email had an account!")
        }
        const pass_wordHash = bcrypt.hashSync(pass_word, 10)
        const userNew = await prisma.nguoiDung.create({
            data: {
                email: email,
                pass_word: pass_wordHash,
                name: name,
            }
        })
        console.log(userNew)        
        delete userNew.pass_word
        return userNew
    },

    signin: async function (req) {
        const { email, pass_word } = req.body
       
        const userExist = await prisma.nguoiDung.findUnique({
            where: {
                email: email,
            }
        })
        if (!userExist) {
            throw new BadRequestException("User does not exist, please register!")
        }
        //Trường hợp người dùng đăng nhập bằng gmail
        if (!userExist.pass_word) {
            throw new BadRequestException("Login by gmail or facebook to update password")
        }
        const isPassword = bcrypt.compareSync(pass_word, userExist.pass_word);
        if (!isPassword) {
            throw new BadRequestException("Invalid password!")
        }
        const tokens = tokenService.createTokens(userExist.id)        
        return tokens;
    },
    refreshToken:async(req) => {
      const {accessToken, refreshToken} = req.body
      // verify accessToken (trường hợp hết hạn): bỏ kiểm tra hết hạn
        const decodeAccessToken = tokenService.verifyAccessToken(accessToken, { ignoreExpiration: true });
        const decodeRefreshToken = tokenService.verifyRefreshToken(refreshToken);
        if (decodeAccessToken.userId !== decodeRefreshToken.userId) throw new UnauthorizedException("Token Invalid");
        const user = await prisma.users.findUnique({
            where: {
                id: decodeRefreshToken.userId,
            },
        });
        if (!user) throw new UnauthorizedException("User Invalid");
        const tokens = tokenService.createTokens(user.id);        
        return tokens;      
    },
}