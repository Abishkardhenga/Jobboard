export class ApiResponse<T = any> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;

  constructor(statusCode: number, message: string, data?: T) {
    this.success = statusCode < 400;
    this.statusCode = statusCode;
    this.message = message;
    if (data) {
      this.data = data;
    }
  }

  static success<T>(data?: T, message = 'Success') {
    return new ApiResponse(200, message, data);
  }

  static created<T>(data?: T, message = 'Resource created successfully') {
    return new ApiResponse(201, message, data);
  }

  static noContent(message = 'No content') {
    return new ApiResponse(204, message);
  }
}
