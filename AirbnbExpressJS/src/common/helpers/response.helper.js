export const responseSuccess=(data, message, statusCode=200) => { 
    return {
          status:`success`,
          statusCode:statusCode,
          message:message,
          data:data
        }
 }
 //Tạo ghi chu riêng cho hàm: chỉ cần gõ /** là được
 /**
  * - Dùng trình bày lôi
  * - Gọi trong middleware đặc biệt trong file server  
  */
 export const responseError=(message="Internal Server Error", statusCode=500, stack=null) => { 
    return {
          status:`error`,
          statusCode:statusCode,
          message:message,
          stack:stack //dấu vết lỗi qua các file, chỉ được dùng trong môi trường dev
        }
 }