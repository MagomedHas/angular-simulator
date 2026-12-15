import { HttpErrorResponse, HttpEvent, HttpEventType, HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs';

export const logInterceptor: HttpInterceptorFn = (req, next) => {

  const t0: number = performance.now()
  return next(req).pipe(
    tap({
      next: (event: HttpEvent<unknown>) => {
        if(event.type === HttpEventType.Response) {
          console.log(
            `${req.method} ${req.urlWithParams} → ${event.status}`,
             `(${(performance.now() - t0).toFixed(1)} мс)`
          );
        }
        },

      error: (error: HttpErrorResponse) => {
        console.log(
          `${req.method} ${req.urlWithParams} → ${error.status} ${error.message}`,
          `(${(performance.now() - t0).toFixed(1)} мс)`
        );
      }
    })
  );

};
