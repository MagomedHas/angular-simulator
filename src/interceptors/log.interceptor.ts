import { HttpEventType, HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs';

export const logInterceptor: HttpInterceptorFn = (req, next) => {

  const t0: number = performance.now()
  return next(req).pipe(
    tap({
      next: event => {
      if(event.type === HttpEventType.Response) {
        console.log(
          `${req.method} ${req.urlWithParams} → ${event.status}`,
           `(${(performance.now() - t0).toFixed(1)} мс)`
        );
      }},
      error: event => {
        console.log(
          `${req.method} ${req.urlWithParams} → ${event.status} ${event.message}`,
          `(${(performance.now() - t0).toFixed(1)} мс)`
        );
      }
    })
);
};
