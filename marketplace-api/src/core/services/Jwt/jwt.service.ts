import * as jwt from 'jsonwebtoken';

export default class JwtService {
  private readonly secretKey = process.env.JWT_SECRET || 'default_secret_key';

  generateToken(payload: object, options?: jwt.SignOptions): string {
    return jwt.sign(payload, this.secretKey, {
      expiresIn: '1hr',
    });
  }

  verifyToken(token: string) {
    try {
      jwt.verify(token, this.secretKey);
      return {
        sucess: true,
      };
    } catch (error) {
      return {
        sucess: false,
      };
    }
  }

  decodeToken(token: string): null | { [key: string]: any } | string {
    return jwt.decode(token);
  }
}
