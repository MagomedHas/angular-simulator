import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { DisplayMessagesService } from '../services/display-messages.service';
import { inject } from '@angular/core';

export const serverErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const message: DisplayMessagesService = inject(DisplayMessagesService)
  return next(req).pipe(
    catchError((error) => {
      if(error.status >= 500 && error.status < 600 ) {
       message.showError(`${error.status}: Ошибка на сервере. Попробуйте позже`);
      }
      return throwError(() => error);
    })
  );
};
