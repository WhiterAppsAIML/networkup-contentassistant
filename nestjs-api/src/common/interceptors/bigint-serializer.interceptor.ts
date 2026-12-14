import {Injectable,NestInterceptor,ExecutionContext,CallHandler,} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class BigIntSerializerInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<any> {
    return next.handle().pipe(map(data => this.serialize(data)));
  }

  private serialize(value: any): any {
    if (value === null || value === undefined) return value;

    if (typeof value === 'bigint') return value.toString();

    if (value instanceof Date) return value;

    if (Array.isArray(value)) {
      return value.map(v => this.serialize(v));
    }

    if (typeof value === 'object') {
      const result: Record<string, any> = {};

      for (const [k, v] of Object.entries(value)) {
        result[k] = this.serialize(v);
      }

      return result;
    }

    return value;
  }
}