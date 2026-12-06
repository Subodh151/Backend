class ApiError extends Error{
    constructor(
        statusCode,
        message="something went wrong",
        errors=[],
        statck = ""
    ){
        super(message)
        this.statusCode=statusCode
        this.data=null
        this.success=false
        this.message=message
        this.errors= errors
    }
}

export {ApiError}