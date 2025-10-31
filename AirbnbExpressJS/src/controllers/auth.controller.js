import { responseSuccess } from "../common/helpers/response.helper";
import { authService } from "../services/auth.service";

export const authController = {
    signup: async function (req, res, next) {
      try {
         const result = await authService.signup(req);
         const response = responseSuccess(result, `Register successfully`);
         res.status(response.statusCode).json(response);
      } catch (err) {
         next(err);
      }
   },

   signin: async function (req, res, next) {
      try {
         const result = await authService.signin(req);
         const response = responseSuccess(result, `Login successfully`);
         res.status(response.statusCode).json(response);
      } catch (err) {
         next(err);
      }
   },
    refreshToken: async function (req, res, next) {
      try {
         const result = await authService.refreshToken(req);
         const response = responseSuccess(result, `refreshToken successfully`);
         res.status(response.statusCode).json(response);
      } catch (err) {
         next(err);
      }
   },
}