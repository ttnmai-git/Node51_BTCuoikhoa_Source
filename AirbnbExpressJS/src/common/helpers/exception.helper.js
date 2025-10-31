import { statusCodes } from "./status-code.helper"
export class BadRequestException extends Error{
    constructor(message="BadRequestException"){
        super (message)
        console.log(statusCodes.BAD_REQUEST);
        this.statusCode=statusCodes.BAD_REQUEST
    }
}
export class ForbiddenException extends Error{
    constructor(message="ForbiddenException"){
        super (message)
        this.statusCode=statusCodes.FORBIDDEN
    }
}
export class UnauthorizedException extends Error{
    constructor(message="UnauthozỉedException"){
        super (message)
        this.statusCode=statusCodes.UNAUTHORIZED
    }
}