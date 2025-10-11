import { NestMiddleware } from '@nestjs/common';
import JwtService from '../services/Jwt/jwt.service';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';

@Injectable()
export default class IsAuthenticated implements NestMiddleware {
  private readonly jwt = new JwtService();
  use(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) throw new UnauthorizedException('Token não fornecido');

      const token = authHeader.split(' ')[1];
      if (!token) throw new UnauthorizedException('Token inválido');
      if (!this.jwt.verifyToken(token).sucess) {
        throw new UnauthorizedException('Token inválido ou exxpirado');
      }
      const decoded = this.jwt.decodeToken(token) as { id: number };
      req.user = decoded;
      next();
    } catch (err) {
      throw new UnauthorizedException('Usuário não autenticado');
    }
  }
}
