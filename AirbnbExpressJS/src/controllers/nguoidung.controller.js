import { responseSuccess } from "../common/helpers/response.helper";
import { nguoidungService } from "../services/nguoidung.service";

export const nguoidungController = {

   findAll: async function (req, res, next) {
      const result = await nguoidungService.findAll(req);
      const response = responseSuccess(result, `Get all nguoidungs successfully`);
      res.status(response.statusCode).json(response);
   },

   findOne: async function (req, res, next) {
      const result = await nguoidungService.findOne(req);
      const response = responseSuccess(result, `Get nguoidung #${req.params.id} successfully`);
      res.status(response.statusCode).json(response);
   },

   update: async function (req, res, next) {
      const result = await nguoidungService.update(req);
      const response = responseSuccess(result, `Update nguoidung #${req.params.id} successfully`);
      res.status(response.statusCode).json(response);
   },

   remove: async function (req, res, next) {
      const result = await nguoidungService.remove(req);
      const response = responseSuccess(result, `Remove nguoidung #${req.params.id} successfully`);
      res.status(response.statusCode).json(response);
   },
   avatarLocal: async function (req, res, next) {
      const result = await nguoidungService.avatarLocal(req);
      const response = responseSuccess(result, `Avatar local successfully`);
      res.status(response.statusCode).json(response);
   },
};